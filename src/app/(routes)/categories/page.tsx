import CategoryGrid from "@/components/categories/category-grid";
import PageHeader from "@/components/ui/page-header";

export default function CategoriesPage() {
  return (
    <div>
      <PageHeader title="Categories" />
      <CategoryGrid />
    </div>
  );
}
