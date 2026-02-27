import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Directory from "../models/directory.model.js";
import nodemailer from "nodemailer";

export const registerService = async ({ email, password, username }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const err = new Error("Email already exists");
    err.statusCode = 409;
    throw err;
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
  if (!passwordRegex.test(password)) {
    const err = new Error(
      "Password must contain uppercase, lowercase, number and special character",
    );
    err.statusCode = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ email, password: hashedPassword, username });

  await Directory.create({
    name: "Main",
    userId: user._id,
    isDefaultDirectory: true,
  });

  return user;
};

export const loginService = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "7d",
  });

  return { user, token };
};

// سرویس بازیابی رمز عبور جدید (ابتدا مطمعن شدن از صحت و وجود ایمیل و بعد ساخت رمز جدید و هش کردن آن. آپدیت یوزر با پسورد جدید و فرستادن رمز جدید با نودمیلر به کاربر)
export const forgotPasswordService = async (email) => {
  const user = await User.findOne({ email });

  // اگر ایمیل وجود نداشت، بی‌سروصدا برمی‌گردیم (جلوگیری از user enumeration)
  if (!user) return;

  const tempPassword = generateTempPassword();
  const hashedPassword = await bcrypt.hash(tempPassword, 10);

  // updateOne به جای save تا validator های مدل دوباره اجرا نشوند
  await User.updateOne(
    { _id: user._id }, // اشاره به یوزر مدنظر
    { password: hashedPassword }, // دیتای جدید برای آپدیت
    { runValidators: true }, // آپشن
  );

  await sendResetEmail(user.email, user.username, tempPassword);
};

// تولید یک پسورد موقت با الزامات امنیتی
function generateTempPassword() {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const digits = "0123456789";
  const special = "@$!%*?&#";
  const all = upper + lower + digits + special;

  // مظمعن شدن از حداقل های امنیتی (حداقل یک کارکتر بزرگ، یک کارکتر کوچک، یک عدد و یک علامت خاص)
  let password =
    upper[Math.floor(Math.random() * upper.length)] +
    lower[Math.floor(Math.random() * lower.length)] +
    digits[Math.floor(Math.random() * digits.length)] +
    special[Math.floor(Math.random() * special.length)];

  // پسرود فعلی چهار کارکتر هست و باید چهار کارکتر رندوم دیگه داشته باشه. چون حداقل های امنیتی انجام شده، فرقی نداره چی باشه. پس چهار کارکتر رندوم از کل کارکتر ها انختاب میکنیم.
  for (let i = 0; i < 4; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }

  // کارکتر های داخل پسورد رو جابجا میکنیم تا بخاطر ترتیب تولید، قابل پیش بینی نباشه
  return password
    .split("") // تبدیل به آرایه برای سورت کردن
    .sort(() => Math.random() - 0.5) // جابجایی تصادفی کارکتر ها
    .join(""); // تبدیل دوباره به رشته
}

// فرسنده ایمیل نودمیلر
async function sendResetEmail(email, username, tempPassword) {
  // کانفییگ نودمیلر با متغیر های محیطی (دات ای ان وی)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    // نام فرسنده ایمیل
    from: `"Todo App" <${process.env.SMTP_USER}>`,
    // نام گیرنده ایمیل
    to: email,
    // موضوع ایمیل
    subject: "Your Temporary Password - Todo App",
    // ایمیل با استایل ساده و قابل خواندن، شامل نام کاربری و پسورد موقت
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #333;">Password Reset</h2>
        <p>Hello <strong>${username}</strong>,</p>
        <p>Your temporary password is:</p>
        <div style="background: #f4f4f4; padding: 16px; border-radius: 8px; text-align: center; margin: 16px 0;">
          <span style="font-size: 24px; font-weight: bold; letter-spacing: 2px; color: #1976d2;">${tempPassword}</span>
        </div>
        <p>Please log in with this temporary password and change it immediately from your profile settings.</p>
        <p style="color: #999; font-size: 12px;">If you did not request a password reset, please ignore this email.</p>
      </div>
    `,
  });
}
