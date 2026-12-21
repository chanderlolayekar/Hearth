import { useCallback, useEffect, useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";

function useCollection(entityName, sort) {
  const entity = useMemo(() => base44.entities[entityName], [entityName]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const page = await entity.list({ sort, limit: 400 });
      setRecords(page?.items ?? (Array.isArray(page) ? page : []));
    } finally {
      setLoading(false);
    }
  }, [entity, sort]);

  useEffect(() => {
    load();
    const unsubscribe = entity.subscribe(() => load());
    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [entity, load]);

  return { records, loading, reload: load };
}

export function useMembers() {
  return useCollection("HouseholdMember", "created_date");
}

export function useShoppingItems() {
  return useCollection("ShoppingItem", "created_date");
}

export function useVariants() {
  return useCollection("ItemVariant", "created_date");
}

export function useChores() {
  return useCollection("Chore", "created_date");
}

export function useTaskLogs() {
  return useCollection("TaskLog", "-completed_at");
}

export function useTemplates() {
  return useCollection("RestockTemplate", "created_date");
}
