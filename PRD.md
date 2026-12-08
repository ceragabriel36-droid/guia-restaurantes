# PRD - SaborYa

## Modelo Entidad-Relación (H10.1)

- *5 tablas:* CATEGORIES, RESTAURANTS, PRODUCTS, ORDERS y ORDER_ITEMS.
- *Relación muchos a muchos (N:M):* Entre ORDERS y PRODUCTS a través de la tabla intermedia ORDER_ITEMS.

```mermaid
erDiagram
  CATEGORIES ||--o{ PRODUCTS : categoriza
  RESTAURANTS ||--o{ PRODUCTS : ofrece
  ORDERS ||--o{ ORDER_ITEMS : contiene
  PRODUCTS ||--o{ ORDER_ITEMS : incluye

  CATEGORIES {
    int id PK
    string name
    string slug
  }

  RESTAURANTS {
    int id PK
    string name
    string address
    string phone
    boolean is_active
  }

  PRODUCTS {
    int id PK
    int category_id FK
    int restaurant_id FK
    string name
    decimal price
    boolean is_available
  }

  ORDERS {
    int id PK
    string customer_name
    string status
    decimal total_amount
    timestamp created_at
  }

  ORDER_ITEMS {
    int id PK
    int order_id FK
    int product_id FK
    int quantity
    decimal unit_price
  }
```
