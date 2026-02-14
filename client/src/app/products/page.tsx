"use client";

import { useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import {
  useProducts,
  useDeleteProduct,
  useCreateProduct,
  useUpdateProduct,
} from "@/hooks/useProducts";
import ProductCard from "@/components/products/ProductCard";
import ProductForm, {
  type ProductFormData,
} from "@/components/products/ProductForm";
import Modal from "@/components/modals/Modal";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Trash2 } from "lucide-react";
import { showToast } from "@/config/ToastConfig";
import type { Product } from "@/types";
import RoleGuard from "@/components/layout/RoleGuard";
import { Role } from "@/types";

function ProductsContent() {
  const { user } = useAuth();
  const { products, loading, refetch } = useProducts();
  const { deleteProduct, loading: deleting } = useDeleteProduct();
  const { createProduct, loading: creating } = useCreateProduct();
  const { updateProduct, loading: updating } = useUpdateProduct();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const categories = [...new Set(products.map((p) => p.category))];

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowProductModal(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setShowProductModal(true);
  };

  const handleCloseModal = () => {
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleSubmit = async (data: ProductFormData) => {
    try {
      if (editingProduct) {
        await updateProduct(
          editingProduct.id,
          data as unknown as Partial<Product>,
        );
        showToast({
          type: "success",
          title: "Product Updated",
          description: `${data.name} has been updated.`,
        });
      } else {
        await createProduct(data as unknown as Partial<Product>);
        showToast({
          type: "success",
          title: "Product Created",
          description: `${data.name} has been added.`,
        });
      }
      handleCloseModal();
      refetch();
    } catch {
      showToast({
        type: "error",
        title: editingProduct ? "Update Failed" : "Create Failed",
        description: "Could not save the product.",
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct(deleteTarget.id);
      showToast({
        type: "success",
        title: "Product Deleted",
        description: `${deleteTarget.name} has been removed.`,
      });
      setDeleteTarget(null);
      refetch();
    } catch {
      showToast({
        type: "error",
        title: "Delete Failed",
        description: "Could not delete the product.",
      });
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-52 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {user && (
          <Button onClick={handleAdd} size="sm" className="ml-auto">
            <Plus size={16} className="mr-1" /> Add Product
          </Button>
        )}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEdit}
              onDelete={(p) => setDeleteTarget(p)}
            />
          ))}
        </div>
      )}

      {/* Product Form Modal */}
      <Modal
        open={showProductModal}
        onOpenChange={(open) => !open && handleCloseModal()}
        title={editingProduct ? "Edit Product" : "Add New Product"}
        description={
          editingProduct
            ? "Update product details"
            : "Add a new product to your inventory"
        }
        className="max-w-2xl"
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          loading={creating || updating}
          submitLabel={editingProduct ? "Update Product" : "Create Product"}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmationModal
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Product"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        icon={Trash2}
        iconClassName="text-destructive"
        confirmLabel={deleting ? "Deleting..." : "Delete"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        variant="destructive"
      />
    </>
  );
}

export default function ProductsPage() {
  return (
    <RoleGuard allowedRoles={[Role.MANAGER, Role.STORE_KEEPER]}>
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground">
            Manage your commodities inventory
          </p>
        </div>
        <ProductsContent />
      </div>
    </RoleGuard>
  );
}
