# APP BACKEND COMBOS
## Estado del Proyecto

Última actualización: Backend MVP Operativo ✅

---

# Arquitectura Actual

```text
Company
    ↓
User
    ↓
Table
    ↓
Order
    ↓
ComboSale
    ↓
Combo
    ↓
Delivery
```

---

# Módulos Completados

## Seguridad

### Autenticación

✅ Login

✅ JWT

✅ Password Hash (bcrypt)

✅ JwtAuthGuard

---

### Roles

✅ SUPER_ADMIN

✅ OWNER

✅ MANAGER

✅ WAITER

✅ CASHIER

✅ CLIENT

---

# Multiempresa

## Companies

### Casos de uso

✅ CreateCompany

✅ GetCompanies

✅ GetCompanyById

✅ ActivateCompany

✅ DeactivateCompany

---

### Reglas

✅ Aislamiento por company_id

✅ SUPER_ADMIN administra empresas

---

# Usuarios

## Users

### Casos de uso

✅ CreateUser

✅ GetUsers

✅ GetUserById

✅ UpdateUser

✅ ActivateUser

✅ DeactivateUser

---

### Reglas

✅ Usuarios aislados por empresa

✅ Roles funcionales

✅ Login funcional

---

# Mesas

## Tables

### Casos de uso

✅ CreateTable

✅ GetTables

✅ GetTableById

✅ GetTableByCode

✅ UpdateTable

✅ ActivateTable

✅ DeactivateTable

---

### Casos de uso adicionales

✅ GetOpenOrderByTable

```http
GET /api/v1/tables/{id}/order
```

---

### Reglas

✅ Código único por empresa

✅ Sólo una comanda OPEN por mesa

---

# Comandas

## Orders

### Casos de uso

✅ CreateOrder

```http
POST /api/v1/orders
```

---

✅ GetOrders

```http
GET /api/v1/orders
```

---

✅ GetOrderById

```http
GET /api/v1/orders/{id}
```

---

✅ GetOrderByNumber

```http
GET /api/v1/orders/number/{orderNumber}
```

---

✅ CloseOrder

```http
PATCH /api/v1/orders/{id}/close
```

---

✅ CancelOrder

```http
PATCH /api/v1/orders/{id}/cancel
```

---

✅ GetOrderSummary

```http
GET /api/v1/orders/{id}/summary
```

---

### Reglas de Negocio

✅ Sólo una comanda OPEN por mesa

✅ Comanda CLOSED no admite nuevas ventas

✅ Comanda CANCELLED no admite nuevas ventas

✅ Registro de closedAt

---

### RN-084

✅ Una comanda NO puede cerrarse si tiene ComboSales OPEN.

```text
Order OPEN
 ↓
ComboSale OPEN
```

Resultado:

```http
409 Conflict
```

---

# Catálogo Comercial

## Combos

### Entidad

```text
Combo
```

Campos:

```text
id
companyId
code
name
description
active
```

---

### Casos de uso

✅ CreateCombo

```http
POST /api/v1/combos
```

---

✅ GetCombos

```http
GET /api/v1/combos
```

---

✅ GetComboById

```http
GET /api/v1/combos/{id}
```

---

✅ UpdateCombo

```http
PATCH /api/v1/combos/{id}
```

---

✅ ActivateCombo

```http
PATCH /api/v1/combos/{id}/activate
```

---

✅ DeactivateCombo

```http
PATCH /api/v1/combos/{id}/deactivate
```

---

### Base de Datos

✅ Tabla combos

✅ FK companies -> combos

✅ UNIQUE(company_id, code)

✅ FK combo_sales.combo_id -> combos.id

---

# Ventas

## ComboSales

### Escenario 1

Venta Directa

```http
POST /api/v1/combo-sales
```

Resultado:

```text
orderId = null
```

✅ Validado

---

### Escenario 2

Venta desde Comanda

```http
POST /api/v1/orders/{id}/combo-sales
```

Resultado:

```text
orderId = UUID_COMANDA
```

✅ Validado

---

### Consultas

✅ GetOrderComboSales

```http
GET /api/v1/orders/{id}/combo-sales
```

---

### Relaciones

✅ ComboSale -> Combo

✅ ComboSale -> Order

✅ ComboSale -> Delivery

---

# Entregas

## Deliveries

### Casos de uso

✅ DeliverUnits

---

✅ GetDeliveries

```http
GET /api/v1/combo-sales/{id}/deliveries
```

---

### Reglas

✅ Entrega parcial

✅ Entrega total

✅ Control de pendientes

✅ Historial de entregas

---

### Estado automático

✅ Cuando:

```text
deliveredUnits
==
totalUnits
```

↓

```text
ComboSaleStatus.CLOSED
```

---

# Flujos Validados

## Flujo 1

Venta Directa

```text
Combo
 ↓
ComboSale
 ↓
Delivery
 ↓
ComboSale CLOSED
```

✅ Validado

---

## Flujo 2

Mesa + Comanda

```text
Table
 ↓
Order
 ↓
ComboSale
 ↓
Delivery
 ↓
ComboSale CLOSED
 ↓
Order CLOSED
```

✅ Validado

---

# Estado del MVP

## Backend

```text
95% - 98%
```

Completamente funcional para operación básica.

---

# Backlog Pendiente

## Ajustes Corto Plazo

### B-01

Enriquecer:

```http
GET /orders/{id}/combo-sales
```

Retornar:

```json
{
  "comboCode": "CB001",
  "comboName": "Tobo 10 Cervezas"
}
```

además del comboId.

---

### B-02

Agregar:

```http
GET /combo-sales/{id}
```

para consultar una venta puntual.

---

### B-03

Documentación Swagger completa.

---

# Sprint E
## Comercialización

### Clientes

#### E-01 Customer

```text
id
companyId
document
name
phone
email
active
```

---

### E-02 Buscar Cliente

Por:

```text
Documento
Teléfono
Nombre
```

---

### E-03 PaymentStatus

```text
PENDING
PARTIAL
PAID
```

---

### E-04 Pagos Parciales

---

### E-05 ReservationTicket

Tickets digitales.

---

### E-06 QR Inteligente

Consultar:

```text
Consumido
Disponible
Pagado
Reservado
```

---

### E-07 Currency

```text
USD
EUR
```

---

### E-08 ExchangeRate

Manejo de tasas.

---

### E-09 ReopenOrder

```http
PATCH /orders/{id}/reopen
```

Reglas:

✅ Sólo CLOSED

✅ Sólo mismo día

✅ No existe otra OPEN

✅ OWNER/MANAGER

---

# Sprint F
## Productos

### F-01 ProductCategory

---

### F-02 Product

```text
id
code
name
price
active
```

---

### F-03 OrderItem

```text
orderId
productId
quantity
unitPrice
total
```

---

### F-04 Agregar Producto a Comanda

```http
POST /orders/{id}/items
```

---

### F-05 Comandas Mixtas

```text
ComboSales
+
Productos
```

Ejemplo:

```text
Combo VIP

2 Refrescos

1 Agua

4 Empanadas
```

---

### F-06 Reportes por Producto

---

# Sprint G
## Inventario

### G-01 Stock

### G-02 Movimientos

### G-03 Entradas

### G-04 Salidas

### G-05 Ajustes

### G-06 Alertas

```text
Stock Bajo
Sin Existencia
```

---

# Sprint H
## Reportería

### H-01 Ventas Diarias

### H-02 Caja Diaria

### H-03 Consumo por Cliente

### H-04 Top Clientes

### H-05 Top Productos

### H-06 Ingresos por Moneda

### H-07 Ingresos por Empresa

---

# Próximo Sprint Recomendado

## Angular Admin

### Autenticación

- Login
- Logout

---

### Dashboard

- Mesas abiertas
- Comandas abiertas
- Ventas
- Entregas

---

### Módulos

- Empresas
- Usuarios
- Mesas
- Comandas
- Combos
- Ventas

---

# Conclusión

El núcleo operacional del sistema quedó validado:

```text
Mesa
 ↓
Comanda
 ↓
Venta
 ↓
Combo
 ↓
Entrega
 ↓
Cierre de Venta
 ↓
Cierre de Comanda
```

✅ Backend MVP Operativo.
✅ Listo para comenzar Angular Admin.