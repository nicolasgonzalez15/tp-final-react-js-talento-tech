import { collection, doc, getDoc, getDocs, setDoc,updateDoc,deleteDoc } from "firebase/firestore";
import { db } from "../firestore/config";

const productosRef = collection(db, "productos");

// Traer todos los productos de Firestore
export const readProductos = () => {
  return getDocs(productosRef).then((resp) =>
    resp.docs.map((documento) => ({
      ...documento.data(),
      id: documento.id,
    }))
  );
};

// Crear producto con ID personalizado
export const crearProducto = async (producto) => {
  const { id, ...datosProducto } = producto;
  const idLimpio = id?.trim();

  if (!idLimpio) {
    throw new Error("El ID del producto es obligatorio");
  }

  const docRef = doc(db, "productos", idLimpio);
  const docExistente = await getDoc(docRef);

  if (docExistente.exists()) {
    return null;
  }

  await setDoc(docRef, datosProducto);
  return { ...datosProducto, id: idLimpio };
};

// Leer un producto por ID
export const readProductoById = async (id) => {
  if (!id) {
    return null;
  }

  const docRef = doc(db, "productos", id);
  const resp = await getDoc(docRef);

  if (resp.exists()) {
    return { ...resp.data(), id: resp.id };
  }

  return null;
};

// Actualizar un producto existente
export const actualizarProducto = async (producto) => {
    const { id, ...datosProducto } = producto;
    
    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);

    await updateDoc(docRef, datosProducto);

    return { ...datosProducto, id: idLimpio };
};

// Eliminar un producto por ID
export const eliminarProducto = async (id) => {
    const docRef = doc(db, "productos", id);

    await deleteDoc(docRef);
};