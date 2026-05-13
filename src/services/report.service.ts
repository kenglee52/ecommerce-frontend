import { fetchProduct } from "./product.service";
import { fetchOrder } from "./order.service";

export const getSalesSummary = async () => {
  try {
    const orders: any[] = (await fetchOrder()) || [];
    // total sales and orders
    const totalOrders = orders.length;
    const totalSales = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);

    // group by day — try many possible date fields and formats
    const byDay: Record<string, number> = {};

    const tryResolveDate = (o: any): Date | null => {
      if (!o) return null;
      const candidates: any[] = [
        o.createdAt,
        o.date,
        o.orderDate,
        o.orderdate,
        o.created_at,
        o.updatedAt,
        o.timestamp,
        o.order_date,
        o.dateOrder,
        o.receiptDate,
        // nested possibilities
        o.receipt?.createdAt,
        o.receipt?.date,
        o.receipt?.created_at,
        o.receipt?.receiptDate,
        o.created,
      ];

      for (const c of candidates) {
        if (c == null) continue;
        // numbers (unix seconds or milliseconds)
        if (typeof c === "number") {
          // heuristic: if seconds (10 digits) -> *1000
          const ts = String(c).length <= 10 ? c * 1000 : c;
          const d = new Date(ts);
          if (!isNaN(d.getTime())) return d;
        }
        // strings
        if (typeof c === "string") {
          const d = new Date(c);
          if (!isNaN(d.getTime())) return d;
        }
      }

      return null;
    };

    // for debugging: if no date keys found, log the first order to help identify field names
    if (orders.length > 0) {
      const sample = orders[0];
      const sampleDate = tryResolveDate(sample);
      if (!sampleDate) {
        console.debug("report.service:getSalesSummary sample order (no date found):", sample);
      }
    }

    orders.forEach((o) => {
      const dObj = tryResolveDate(o);
      const day = dObj ? dObj.toISOString().slice(0, 10) : "unknown";
      byDay[day] = (byDay[day] || 0) + (Number(o.total) || 0);
    });

    const salesByDay = Object.keys(byDay)
      .map((k) => ({ day: k, total: byDay[k] }))
      .sort((a, b) => (a.day < b.day ? -1 : 1));

    return { totalOrders, totalSales, salesByDay, orders };
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getProductSales = async () => {
  try {
    const products: any[] = (await fetchProduct()) || [];
    const orders: any[] = (await fetchOrder()) || [];

    // accumulate quantity and revenue by productID
    const map: Record<number, { productID: number; qty: number; revenue: number }> = {};
    orders.forEach((o) => {
      const pid = Number(o.productID || o.productId || o.product_id);
      const qty = Number(o.quantity || o.qty || 0);
      const total = Number(o.total || 0);
      if (!pid) return;
      if (!map[pid]) map[pid] = { productID: pid, qty: 0, revenue: 0 };
      map[pid].qty += qty;
      map[pid].revenue += total;
    });

    const rows = products.map((p: any) => {
      const pid = Number(p.id || p.productID || p.productId);
      const stat = map[pid] || { qty: 0, revenue: 0 };
      return {
        id: pid,
        name: p.productName || p.name || p.title || `#${pid}`,
        stock: p.stock || 0,
        soldQuantity: stat.qty,
        revenue: stat.revenue,
      };
    });

    const best = [...rows].sort((a, b) => b.soldQuantity - a.soldQuantity).slice(0, 10);
    const worst = [...rows].sort((a, b) => a.soldQuantity - b.soldQuantity).slice(0, 10);

    return { rows, best, worst };
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// simple CSV export helper
export const exportCSV = (filename: string, rows: any[]) => {
  if (!rows || !rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(","), ...rows.map((r) => keys.map((k) => JSON.stringify(r[k] ?? "")).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
