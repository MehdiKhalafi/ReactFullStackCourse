const getErrorMessage = (error) => {
    if (error.code === "ERR_CANCELED") {
        return "درخواست لغو شد";
    }

    if (!error.response) {
        return "ارتباط با سرور برقرار نشد. اتصال و وضعیت سرور را بررسی کنید.";
    }

    switch (error.response.status) {
        case 400:
            return "اطلاعات ارسال‌شده معتبر نیست.";
        case 401:
            return "برای دسترسی به این بخش باید وارد شوید.";
        case 403:
            return "شما اجازه دسترسی به این بخش را ندارید.";
        case 404:
            return "اطلاعات موردنظر پیدا نشد.";
        case 409:
            return "تعارض در اطلاعات ارسالی وجود دارد.";
        case 500:
            return "خطای داخلی سرور رخ داده است.";
        default:
            return "خطای غیرمنتظره‌ای رخ داده است.";
    }
};

export default getErrorMessage;