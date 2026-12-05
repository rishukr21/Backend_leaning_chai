# Backend Utilities – Quick Revision

Ye teen utility files Express backend mein error handling aur API responses ko standard banati hain.

## 1. ApiError.js

**Purpose:** Custom error object create karna, taaki sabhi API errors ka format consistent rahe.

- `extends Error`: JavaScript ki built-in Error class inherit karta hai.
- `super(message)`: Parent constructor call karta hai.
- `statusCode`, `message`, `errors`: Error ki details store karte hain.
- `data = null`, `success = false`: Failed request ko represent karte hain.
- `Error.captureStackTrace()`: Debugging ke liye stack trace capture karta hai.

```js
if (!user) {
    throw new ApiError(404, "User not found");
}
```

## 2. ApiResponse.js

**Purpose:** API response ka standard object create karna.

- `statusCode`: HTTP status code.
- `data`: Client ko bhejne wala actual data.
- `message`: Response ka description.
- `success = statusCode < 400`: Status code ke basis par success decide karta hai.

```js
return res.status(200).json(
    new ApiResponse(200, user, "User fetched successfully")
);
```

## 3. asyncHandler.js

**Purpose:** Async controllers ke rejected promises ko handle karna, bina har controller mein try-catch likhe.

```js
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err));
    };
};
```

- `requestHandler`: Actual controller function.
- Higher-order function: Function accept aur return karta hai.
- `Promise.resolve()`: Controller ke result ko Promise ke form mein handle karta hai.
- `.catch()`: Promise rejection catch karta hai.
- `next(err)`: Error ko Express error-handling middleware tak forward karta hai.

## Combined Example

```js
const getUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id)
        .select("-password -refreshToken");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json(
        new ApiResponse(200, user, "User fetched successfully")
    );
});
```

## Working Flow

```text
Client Request
      |
 asyncHandler
      |
  Controller
      |
      +-- Success --> ApiResponse --> res.json()
      |
      +-- Error ----> Promise rejection --> next(err)
                                            |
                                   Error-handling middleware
                                            |
                                      Error response
```

## Quick Revision Table

| Utility | Kaam | Usage |
|---|---|---|
| ApiError | Custom error create karna | `throw new ApiError(...)` |
| ApiResponse | Standard response object banana | `new ApiResponse(...)` |
| asyncHandler | Async errors forward karna | `asyncHandler(async (req, res) => {...})` |

**Yaad rakho:** ApiError aur ApiResponse sirf objects banate hain. Actual HTTP response Express bhejta hai. asyncHandler error ko forward karta hai, khud response nahi bhejta. Global error-handling middleware routes ke baad register karo aur production mein stack trace expose mat karo.

**Version note:** Ye asyncHandler pattern mainly Express 4 ke liye useful hai. Express 5 returned rejected promises automatically forward karta hai. Is wrapper mein Promise.resolve khud synchronous throws catch nahi karta; Express synchronous route errors handle karta hai.
