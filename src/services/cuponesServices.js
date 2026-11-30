import { collection, doc, getDoc, getDocs, setDoc,deleteDoc } from "firebase/firestore";
import { db } from "../firestore/config";

const cuponesRef = collection(db, "cupones");

// Traer todos los cupones de Firestore
export const readCupones = () => {
  return getDocs(cuponesRef).then((resp) =>
    resp.docs.map((documento) => ({
      ...documento.data(),
      id: documento.id,
    }))
  );
};

// Crear cupones con ID personalizado
export const crearCupon = async (cupon) => {
  const { id, ...datosCupon } = cupon;
  const idLimpio = id?.trim();

  if (!idLimpio) {
    throw new Error("El ID del cupón es obligatorio");
  }

  const docRef = doc(db, "cupones", idLimpio);
  const docExistente = await getDoc(docRef);

  if (docExistente.exists()) {
    return null;
  }

  await setDoc(docRef, datosCupon);
  return { ...datosCupon, id: idLimpio };
};

// Eliminar un cupón por ID
export const eliminarCupon = async (id) => {
    const docRef = doc(db, "cupones", id);

    await deleteDoc(docRef);
};