// PicoSpace Gallery core utility — pure, unit-tested.
// Gift-shop cart maths in integer VND: line totals, percentage discount
// then VAT, rounded once at the end so receipts always reconcile.
export function cartTotals(items, {discountRate=0, taxRate=0.08}={}) {
  const subtotal=items.reduce((s,i)=>s+i.price*Math.max(0,i.qty),0);
  const discount=Math.round(subtotal*Math.min(1,Math.max(0,discountRate)));
  const taxable=subtotal-discount;
  const tax=Math.round(taxable*Math.max(0,taxRate));
  return { subtotal, discount, tax, total: taxable+tax,
           itemCount: items.reduce((s,i)=>s+Math.max(0,i.qty),0) };
}
