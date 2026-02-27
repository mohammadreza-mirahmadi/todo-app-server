import sendResponse from "../utils/sendResponse.js";

const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV === "development") {
    console.log(err.stack);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // MongoDB Errors:
  // MongoDB Incorrect ID Error:
  if (err.name === "CastError") {
    message = `Resource not found with if of ${err.value}.`;
    statusCode = 404;
    return sendResponse(res, {
      statusCode: statusCode,
      success: false,
      message: message,
    });
  }

  // MongoDB validaton Error:
  if (err.name === "ValidationError") {
    message = Object.values(err.errors)
      .map((value) => value.message)
      .join(", ");

    statusCode = 400;
    return sendResponse(res, {
      statusCode: statusCode,
      success: false,
      message: message,
    });
  }

  // MongoDB Repeat Value Error:
  if (err.code === 11000) {
    message = "Duplicate feild value entered.";
    statusCode = 400;
    return sendResponse(res, {
      statusCode: statusCode,
      success: false,
      message: message,
    });
  }

  // Other Error:
  return sendResponse(res, {
    statusCode: statusCode,
    success: false,
    message: message,
  });
};

export default errorHandler;

// این میدلور ارور هایی که از طرف asyncHandler می آید را گرفته و مدیریت میکند. این میدلور باید آخر همه روت ها نوشته شود. زیرا قرار است ارور های آنها را بگیرد و باید ابتدا آنها اجرا شوند و سپس به این میدلور برسند.

// میدلوری که برای ارور ساخته میشه باید چهار آرگومان داشته باشه. وقتی next() مینویسیم، فقط به میدلور عادی میره ولی اگر داخل next() چیزی باشه، همه میدلور های عادی اسکیپ میشن و به اولین میدلور ارور که چهار آرگومان داره میره. پس بعدا داخل ولیدیشن ها ما نکست ها رو با یه آبجکت میفرستیم تا به این میدلور آورده شود.
