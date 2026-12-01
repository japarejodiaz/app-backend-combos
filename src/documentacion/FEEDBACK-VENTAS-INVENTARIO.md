# Feedback de Negocio

## Inventario por Producto

Fecha: 30-11-2026

Origen:
Feedback recibido durante la revisión del flujo de ventas y consumos.

### Necesidad detectada

Actualmente los combos se venden como una entidad única:

```text
Tobo Polar x10
Combo Premium
```

Pero el negocio necesita identificar:

- Marca
- Tipo de envase
- Presentación
- Volumen
- Consumo por producto

Ejemplos:

```text
Polar Pilsen
Botella
222 ml
```

```text
Polar Pilsen
Botella
333 ml
```

```text
Corona
Botella
355 ml
```

```text
Polar Ice
Lata
355 ml
```

---

### Objetivos futuros

Poder responder:

```text
¿Cuántas Polar 222 ml se vendieron?
```

```text
¿Cuántas Coronas se consumieron este mes?
```

```text
¿Cuánto inventario queda por marca?
```

```text
¿Cuánto debo comprar la próxima semana?
```

---

### Decisión Arquitectónica

No implementar un módulo de inventario todavía.

Primero introducir:

```text
Producto
```

y luego:

```text
Detalle del Combo
```

---

### Entidades Futuras

Product

```text
id
companyId

name
brand
containerType
volumeMl

active
```

---

ComboDetail

```text
id

comboId

productId

quantity
```

---

### Roadmap

Sprint Productos

```text
CRUD Productos
```

---

Sprint Composición de Combos

```text
Combo
 ↓
Detalle
 ↓
Producto
```

---

Sprint Inventario

```text
Entradas

Salidas

Ajustes

Stock Actual

Alertas
```

---

### Consideración Importante

El módulo actual de ComboSale ya genera la información necesaria para que el inventario futuro pueda descontar existencias automáticamente.