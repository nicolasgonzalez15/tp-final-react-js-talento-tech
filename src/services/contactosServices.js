import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../firestore/config";

const contactosRef = collection(db, "contactos");

// Traer todos los contactos de Firestore
export const readContactos = () => {
  return getDocs(contactosRef).then((resp) =>
    resp.docs.map((documento) => ({
      ...documento.data(),
      id: documento.id,
    }))
  );
};

// Leer un contacto por ID
export const readContactoById = async (id) => {
  if (!id) {
    return null;
  }

  const docRef = doc(db, "contactos", id);
  const resp = await getDoc(docRef);

  if (resp.exists()) {
    return { ...resp.data(), id: resp.id };
  }

  return null;
}