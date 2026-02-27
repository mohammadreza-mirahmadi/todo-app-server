const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;

// این فانکشن از نوشتن try-catch ها هر بار داخل توابع async جلوگیری میکند. درواقع برای کنترلر های این سرور باید به ازای هر فانکشن، یک try-catch نوشت که با این فانکشن از این کار جلوگیری میشود. فانکشن مدنظر به عنوان fn(req, res, next) داخل این هندلر وارد میشود و با Promise.resolve() مطمئن میشویم که فانکشن واقعا asyn است. سپس اگر خطایی داخل این فانکشن باشد شکار شده و از طریق catch(next) به یک میدلور مخصوص این کار ارسال میشود تا در آنجا خطا مدیریت شود.

// () => () => {} is equivalent to function() { return function() {}}
