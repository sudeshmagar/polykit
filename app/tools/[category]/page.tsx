import { toolsConfig } from "@/config/tools.config";
import CategoryCard from "@/components/category-card";

type Props = {
    params: { category: string };
};

export default function CategoryPage({ params }: Props) {
    const category = toolsConfig.find(
        (c) => c.slug === params.category
    );

    if (!category) return <p>Category not found</p>;

    return (
        <div className="flex flex-col">
            <h1 className="text-2xl font-bold mb-6">{category.title}</h1>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {category.items.map((tool) => (
                    <CategoryCard
                        key={tool.title}
                        title={tool.title}
                        desc={tool.desc ?? ""}
                        href={tool.url}
                    />
                ))}
            </div>
        </div>
    );
}
