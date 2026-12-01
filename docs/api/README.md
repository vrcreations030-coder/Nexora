# NEXORA API v1

Base path: `/api/v1`

All responses use JSON and the common envelope:

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```

Errors use `success: false` and an `error` object containing a stable code and safe message.

## Health

`GET /api/v1/health`

Returns service status and environment. It does not expose secrets or infrastructure credentials.

## Verified products

`GET /api/v1/products`

Optional query parameters:

- `q`: search product name or brand (maximum 80 characters).
- `category`: exact category match, case-insensitive (maximum 60 characters).
- `limit`: positive integer; defaults to 12 and is capped at 24.

Only published products with verified status, a verification timestamp, HTTPS source URL, and a data check within the previous 90 days are returned. Product image URLs must be HTTPS when present.

## Verified deals

`GET /api/v1/deals`

Optional query parameter:

- `limit`: positive integer; defaults to 12 and is capped at 24.

Only published and verified deals are returned when:
- The related product is also published and verified.
- The deal has a verification timestamp and was checked within the previous 24 hours.
- The product data was checked within the previous 90 days.
- The offer, source and product source URLs use HTTPS.
- The deal is within its configured start/end time window.

Prices are integer paise (for example, ₹1,299.00 is `129900`) and currency is INR.

## Data trust rules

- No example or fabricated catalogue entries are seeded.
- Product and deal source URLs are retained for review.
- Pending, rejected, expired, stale or unpublished records are not exposed.
- A missing D1 binding returns HTTP 503; it never silently returns fake content.

## CORS

Set `FRONTEND_ORIGIN` to the exact deployed frontend origin (scheme and host, no path). The API does not allow wildcard origins.
