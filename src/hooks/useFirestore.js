import { useReducer, useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  setDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const initialState = {
  document: null,
  isPending: false,
  error: null,
  success: null,
};

const firestoreReducer = (state, action) => {
  switch (action.type) {
    case "IS_PENDING":
      return {
        isPending: true,
        document: null,
        success: false,
        error: null,
      };
    case "ADDED_DOCUMENT":
      return {
        isPending: false,
        document: action.payload,
        success: true,
        error: null,
      };
    case "SET_DOCUMENT":
      return {
        isPending: false,
        document: action.payload,
        success: true,
        error: null,
      };
    case "DELETED_DOCUMENT":
      return {
        isPending: false,
        document: null,
        success: true,
        error: null,
      };
    case "UPDATED_DOCUMENT":
      return {
        isPending: false,
        document: action.payload,
        success: true,
        error: null,
      };
    case "ERROR":
      return {
        isPending: false,
        document: null,
        success: false,
        error: action.payload,
      };
    default:
      return { ...state, isPending: false };
  }
};

export const useFirestore = (coll) => {
  const [response, dispatch] = useReducer(firestoreReducer, initialState);
  const [status, setStatus] = useState("idle");
  const [isCancelled, setIsCancelled] = useState(false);

  // Collection ref
  const ref = collection(db, coll);

  // Only dispatch if not cancelled
  const dispatchIfNotCancelled = (action) => {
    if (!isCancelled) {
      dispatch(action);
    }
  };

  // Add a document
  const addDocument = async (doc) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      const createdAt = new Date().getTime();
      const addedDocument = await addDoc(ref, { ...doc, createdAt });
      dispatchIfNotCancelled({
        type: "ADDED_DOCUMENT",
        status: "success",
        payload: addedDocument,
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "SUCCESS", payload: addedDocument.id };
    } catch (err) {
      console.log(`Error adding document to ${coll}`, err);
      console.log("Document => ", doc);
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  // Set a document
  const createDocument = async (id, data) => {
    setStatus("pending");
    const createdAt = new Date().getTime();
    const completeData = {
      ...data,
      id,
      createdAt,
    };

    try {
      await setDoc(doc(db, coll, id), completeData);

      dispatchIfNotCancelled({
        type: "SET_DOCUMENT",
        status: "success",
        payload: id,
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "SUCCESS", payload: id };
    } catch (err) {
      console.log(`Error creating document ${id} to ${coll}`, err);
      console.log(`Data would be: `, completeData);
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  // Update a document
  const updateDocument = async (id, updates) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      const docRef = doc(db, coll, id);
      const updatedDocument = await updateDoc(docRef, {
        ...updates,
        updatedAt: new Date().getTime(),
      });
      dispatchIfNotCancelled({
        type: "UPDATED_DOCUMENT",
        status: "success",
        payload: updatedDocument,
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      console.log(`Updated document ${id} to ${coll}`, updatedDocument);
      return { type: "SUCCESS", payload: updatedDocument };
    } catch (err) {
      console.log(`Error updating document ${id} to ${coll}`, err);
      console.log(`Updates would be: `, updates);
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  // Remove a document
  const deleteDocument = async (id) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      await deleteDoc(doc(ref, id));
      dispatchIfNotCancelled({
        type: "DELETED_DOCUMENT",
        status: "success",
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "SUCCESS", payload: "" };
    } catch (err) {
      console.log(`Error deleting document ${id} for collection ${coll}`, err);
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  const addSubDocument = async (docId, subcoll, data) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      const createdAt = new Date().getTime();
      const subcollRef = collection(db, `${coll}/${docId}/${subcoll}`);
      const addedSubDocument = await addDoc(subcollRef, { ...data, createdAt });
      dispatchIfNotCancelled({
        type: "ADDED_DOCUMENT",
        status: "success",
        payload: addedSubDocument,
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "SUCCESS", payload: addedSubDocument.id };
    } catch (err) {
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  // Remove a subdocument
  const deleteSubDocument = async (docId, subcoll, subDocId) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      const subDocRef = doc(db, `${coll}/${docId}/${subcoll}`, subDocId);
      await deleteDoc(subDocRef);
      dispatchIfNotCancelled({
        type: "DELETED_DOCUMENT",
        status: "success",
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "SUCCESS", payload: "" };
    } catch (err) {
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  const updateSubDocument = async (docId, subcoll, subDocId, updates) => {
    dispatch({ type: "IS_PENDING", status: "pending" });
    setStatus("pending");
    try {
      const subDocRef = doc(db, `${coll}/${docId}/${subcoll}`, subDocId);
      const updatedSubDocument = await updateDoc(subDocRef, {
        ...updates,
        lastEdited: new Date().getTime(),
      });
      dispatchIfNotCancelled({
        type: "UPDATED_DOCUMENT",
        payload: updatedSubDocument,
        status: "success",
      });
      setTimeout(() => {
        setStatus("success");
      }, 1000);
      return { type: "SUCCESS", payload: updatedSubDocument };
    } catch (err) {
      dispatchIfNotCancelled({
        type: "ERROR",
        payload: err.message,
        status: "error",
      });
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
      return { type: "ERROR", payload: err.message };
    }
  };

  useEffect(() => () => setIsCancelled(true), []);

  return {
    addDocument,
    deleteDocument,
    createDocument,
    updateDocument,
    addSubDocument,
    updateSubDocument,
    deleteSubDocument,
    status,
    response,
  };
};
