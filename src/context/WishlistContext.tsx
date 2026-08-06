"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export interface WishlistItem {
  _id: string;
  userId: string;
  productId: any; // Can be ObjectId (populated Product) or string ID
  notifyOnRestock: boolean;
  notified: boolean;
  createdAt: string;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  wishlistProductIds: Set<string>;
  wishlistCount: number;
  isLoading: boolean;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string, notifyOnRestock?: boolean, condition?: string) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<void>;
  refreshWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  wishlistProductIds: new Set(),
  wishlistCount: 0,
  isLoading: false,
  isInWishlist: () => false,
  toggleWishlist: async () => false,
  removeFromWishlist: async () => {},
  refreshWishlist: async () => {},
});

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshWishlist = useCallback(async () => {
    if (status !== "authenticated" || !session?.user) {
      setWishlist([]);
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch("/api/wishlist");
      if (res.ok) {
        const data = await res.json();
        setWishlist(data.wishlist || []);
      }
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);
    } finally {
      setIsLoading(false);
    }
  }, [status, session]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const wishlistProductIds = new Set(
    wishlist.map((item) => {
      // Handle both populated ObjectId and string ID
      if (typeof item.productId === "object" && item.productId !== null) {
        return item.productId._id?.toString() || item.productId.id?.toString();
      }
      return item.productId;
    })
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      if (!productId) return false;
      const result = wishlistProductIds.has(productId);
      console.log("[WISHLIST_DEBUG] isInWishlist check:", productId, "result:", result, "set size:", wishlistProductIds.size);
      return result;
    },
    [wishlistProductIds]
  );

  const toggleWishlist = async (productId: string, notifyOnRestock = true, condition?: string) => {
    if (status === "unauthenticated" || !session) {
      const currentPath = window.location.pathname + window.location.search;
      router.push(`/login?callbackUrl=${encodeURIComponent(currentPath)}`);
      return false;
    }

    const currentlyWishlisted = isInWishlist(productId);

    // Optimistic UI Update
    if (currentlyWishlisted) {
      setWishlist((prev) =>
        prev.filter((item) => {
          const id =
            typeof item.productId === "object" && item.productId !== null
              ? item.productId._id?.toString() || item.productId.id?.toString()
              : item.productId;
          return id !== productId;
        })
      );
    } else {
      setWishlist((prev) => [
        ...prev,
        {
          _id: `temp-${Date.now()}`,
          userId: session.user.id || "",
          productId: productId,
          notifyOnRestock,
          notified: false,
          createdAt: new Date().toISOString(),
        },
      ]);
    }

    try {
      if (currentlyWishlisted) {
        const res = await fetch(`/api/wishlist?productId=${productId}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete");
      } else {
        const res = await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, notifyOnRestock, condition }),
        });
        if (!res.ok) throw new Error("Failed to add");
      }
      await refreshWishlist();
      return !currentlyWishlisted;
    } catch (err) {
      console.error("Wishlist operation failed, reverting:", err);
      await refreshWishlist();
      return currentlyWishlisted;
    }
  };

  const removeFromWishlist = async (productId: string) => {
    await toggleWishlist(productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistProductIds,
        wishlistCount: wishlist.length,
        isLoading,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        refreshWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
