import { db } from "../firebase/firebaseConfig";
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { levelsDB } from "../data/levelsDB";

function mergeWithLocalFallback(id, remoteData) {
  const local = levelsDB[id];
  if (!remoteData) return local ? { ...local } : null;
  if (!local) return remoteData;

  return {
    ...local,
    ...remoteData,
    info: remoteData.info || local.info,
    flexibleRanges: remoteData.flexibleRanges || local.flexibleRanges,
    blocks: (remoteData.blocks || local.blocks).map((block) => {
      const localBlock = local.blocks?.find((b) => b.id === block.id);
      return localBlock ? { ...localBlock, ...block } : block;
    }),
  };
}

export async function getLevelById(id) {
  try {
    const snap = await getDoc(doc(db, "levels", id));
    const remote = snap.exists() ? { id: snap.id, ...snap.data() } : null;
    return mergeWithLocalFallback(id, remote);
  } catch (error) {
    console.warn("Firestore unavailable for level, using local fallback:", error);
    return levelsDB[id] ? { ...levelsDB[id] } : null;
  }
}

export async function getLevelsByStage(stageId) {
  try {
    const q = query(collection(db, "levels"), where("stageId", "==", stageId));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const docs = snap.docs.map((d) => mergeWithLocalFallback(d.id, { id: d.id, ...d.data() }));
      return docs.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (error) {
    console.warn("Firestore unavailable for stage, using local fallback:", error);
  }

  return Object.values(levelsDB)
    .filter((l) => l.stageId === stageId)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

export async function getLevelsBySection(sectionId) {
  try {
    const q = query(collection(db, "levels"), where("sectionId", "==", sectionId));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const docs = snap.docs.map((d) => mergeWithLocalFallback(d.id, { id: d.id, ...d.data() }));
      return docs.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (error) {
    console.warn("Firestore unavailable for section, using local fallback:", error);
  }

  return Object.values(levelsDB)
    .filter((l) => l.sectionId === sectionId)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}
