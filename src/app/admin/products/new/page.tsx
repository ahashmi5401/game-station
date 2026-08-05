import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-volt)] block mb-1">
          Catalog Management
        </span>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-[var(--color-obsidian)]">
          Create New Product
        </h1>
        <p className="font-body text-xs text-[var(--color-slate)] mt-1">
          Add hardware, games, or accessories with Cloudinary image hosting.
        </p>
      </div>

      <ProductForm />
    </div>
  );
}
