import axiosInstance from "./axiosInstance";

// Save the new order. `path` e.g. "/api/team", `ids` = ordered array of _id
export const reorderItems = async (path, ids) => {
  try {
    const response = await axiosInstance.put(`${path}/reorder`, { ids });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Returns a new array with item `id` moved: "first" | "up" | "down" | "last"
// (returns null if nothing would change)
export const moveInList = (list, id, to) => {
  const from = list.findIndex((x) => x._id === id);
  if (from === -1) return null;
  let target = from;
  if (to === "first") target = 0;
  else if (to === "last") target = list.length - 1;
  else if (to === "up") target = from - 1;
  else if (to === "down") target = from + 1;
  if (target < 0 || target >= list.length || target === from) return null;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(target, 0, item);
  return next;
};
