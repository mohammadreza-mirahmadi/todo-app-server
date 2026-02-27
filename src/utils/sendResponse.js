const sendResponse = (
  res,
  {
    statusCode = 200,
    success = true,
    message = "Success",
    data = null,
    pagination = null,
  },
) => {
  res.status(statusCode).json({ success, message, data, pagination });
};

export default sendResponse;

// ساختار و استراکچر رسپانس باید یکسان باشد. بنابر این برای اینکه مطمعن شویم ساختار یکسان است و چیزی از قلم نمیوفتد، از این فانکشن استفاده میکنیم.
