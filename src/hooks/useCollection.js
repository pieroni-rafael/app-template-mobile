/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState, useRef } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  collectionGroup,
} from "firebase/firestore";
import { db } from "../lib/firebase";

// Custom hook to check if arrays are deeply equal
const useDeepCompareEffect = (callback, dependencies) => {
  const currentDependenciesRef = useRef();

  if (
    !currentDependenciesRef.current ||
    !areArraysEqual(currentDependenciesRef.current, dependencies)
  ) {
    currentDependenciesRef.current = dependencies;
  }

  useEffect(callback, [currentDependenciesRef.current]);
};

// Helper function to check if two arrays are deeply equal
const areArraysEqual = (a, b) => {
  if (a === b) return true;
  if (!a || !b) return false;
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    if (Array.isArray(a[i]) && Array.isArray(b[i])) {
      if (!areArraysEqual(a[i], b[i])) return false;
    } else if (typeof a[i] === "object" && typeof b[i] === "object") {
      if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) return false;
    } else if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
};

export const useCollection = (
  coll,
  _query = null,
  _orderBy = null,
  _query2 = null,
  _limit = null,
  isGroup = false,
  _dynamicQuery = null
) => {
  const [documents, setDocuments] = useState(null);
  const [error, setError] = useState(null);

  if (!coll) {
    console.log("Coleção não informada");
    return { documents: [], error: "Coleção não informada" };
  }

  useDeepCompareEffect(() => {
    // Early return if no collection
    if (!coll) return;

    let ref = isGroup ? collectionGroup(db, coll) : collection(db, coll);

    const filters = [];
    if (_query) filters.push(where(..._query));
    if (_query2) filters.push(where(..._query2));
    if (_dynamicQuery) filters.push(where(..._dynamicQuery));
    if (_orderBy) filters.push(orderBy(..._orderBy));
    if (_limit) filters.push(limit(_limit));

    if (filters.length > 0) {
      ref = query(ref, ...filters);
    }

    const unsub = onSnapshot(
      ref,
      (snapshot) => {
        const results = [];
        snapshot.forEach((doc) => {
          if (
            doc.data().status !== "deleted" &&
            doc.data().companyStatus !== "deleted"
          ) {
            results.push({ ...doc.data(), id: doc.id });
          }
        });

        setDocuments(results);
        setError(null);
      },
      (error) => {
        console.log("Erro na coleção ", coll);
        console.log(error);
        setError("Could not list transactions.");
      }
    );

    return () => unsub();
  }, [coll, isGroup, _query, _query2, _dynamicQuery, _orderBy, _limit]);

  return { documents, error };
};
