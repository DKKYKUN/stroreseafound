import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Fish, Fisherman, fishermenData } from "@/data/mockData";

export function useFish() {
  const [fish, setFish] = useState<Fish[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFish = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("fish")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal fetch fish:", error.message);
      setLoading(false);
      return;
    }

    const mapped: Fish[] = (data || []).map((row: any) => ({
      id:          row.id,
      name:        row.name,
      category:    row.category,
      price:       row.price,
      stock:       row.stock,
      unit:        row.unit,
      description: row.description ?? "",
      image:       row.image ?? "",
      fishermanId: row.fisherman_id ?? "",
      badge:       row.badge ?? undefined,
    }));

    setFish(mapped);
    setLoading(false);
  }, []);

  useEffect(() => { fetchFish(); }, [fetchFish]);

  const add = useCallback(async (f: Omit<Fish, "id">) => {
    const { error } = await supabase.from("fish").insert({
      name:         f.name,
      category:     f.category,
      price:        f.price,
      stock:        f.stock,
      unit:         f.unit,
      description:  f.description,
      image:        f.image,
      fisherman_id: f.fishermanId,
      badge:        f.badge ?? null,
    });
    if (error) { console.error(error.message); return; }
    await fetchFish();
  }, [fetchFish]);

  const update = useCallback(async (id: string, patch: Partial<Fish>) => {
    const payload: Record<string, any> = {};
    if (patch.name        !== undefined) payload.name         = patch.name;
    if (patch.category    !== undefined) payload.category     = patch.category;
    if (patch.price       !== undefined) payload.price        = patch.price;
    if (patch.stock       !== undefined) payload.stock        = patch.stock;
    if (patch.unit        !== undefined) payload.unit         = patch.unit;
    if (patch.description !== undefined) payload.description  = patch.description;
    if (patch.image       !== undefined) payload.image        = patch.image;
    if (patch.fishermanId !== undefined) payload.fisherman_id = patch.fishermanId;
    if (patch.badge       !== undefined) payload.badge        = patch.badge ?? null;
    const { error } = await supabase.from("fish").update(payload).eq("id", id);
    if (error) { console.error(error.message); return; }
    await fetchFish();
  }, [fetchFish]);

  const remove = useCallback(async (id: string) => {
    const { error } = await supabase.from("fish").delete().eq("id", id);
    if (error) { console.error(error.message); return; }
    await fetchFish();
  }, [fetchFish]);

  return { fish, loading, add, update, remove };
}

export function useFishermen() {
  const [fishermen] = useState<Fisherman[]>(fishermenData);
  const update = useCallback((_id: string, _patch: Partial<Fisherman>) => {}, []);
  return { fishermen, update };
}

const ADMIN_KEY = "seafound_admin";

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    typeof window !== "undefined" && localStorage.getItem(ADMIN_KEY) === "true"
  );
  const login = (u: string, p: string) => {
    if (u === "admin" && p === "admin123") {
      localStorage.setItem(ADMIN_KEY, "true");
      setIsAdmin(true);
      return true;
    }
    return false;
  };
  const logout = () => { localStorage.removeItem(ADMIN_KEY); setIsAdmin(false); };
  return { isAdmin, login, logout };
}

export const formatRp = (n: number) => "Rp " + n.toLocaleString("id-ID");
export const waLink = (phone: string, msg: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
