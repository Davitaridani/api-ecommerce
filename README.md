# Elysia Product REST API

## Development
To start the development server run:
```bash
bun run dev
```

Open http://localhost:3000/ with your browser to see the result.

## Product endpoints

The API stores products in memory (data resets when the server restarts).

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/products` | List products; supports `search`, `category`, `page`, and `limit` query parameters |
| `GET` | `/products/:id` | Get one product |
| `POST` | `/products` | Create a product |
| `PUT` / `PATCH` | `/products/:id` | Update one or more product fields |
| `DELETE` | `/products/:id` | Delete a product |

Create a product:

```bash
curl -X POST http://localhost:3000/products \
  -H 'Content-Type: application/json' \
  -d '{"name":"Mechanical Keyboard","description":"Hot-swappable 75% keyboard","price":89.99,"category":"accessories","stock":25}'
```
# api-ecommerce
