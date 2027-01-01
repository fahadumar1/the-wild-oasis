import { supabase } from "../lib/supabaseClient";
export const getCabins = async () => {
  let { data: cabins, error } = await supabase.from("cabins").select("*");
  if (error) {
    throw new Error("Cabins could not be loaded");
  }
  return cabins;
};

export const deleteCabin = async (id) => {
  const { error } = await supabase.from("cabins").delete().eq("id", id);
  if (error) {
    throw new Error("Cabins could not be deleted");
  }
};

export const createEditCabin = async (newCabin, id) => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // declare before use

  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl); // startsWith, not startWith

  const imageName = `${Math.random()}-${newCabin.image.name}`.replaceAll(
    "/",
    "",
  );
  const imagePath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

  // 1. Upload only if a new file was chosen
  if (!hasImagePath) {
    const { error: storageError } = await supabase.storage
      .from("cabin-images")
      .upload(imageName, newCabin.image);

    if (storageError) throw new Error("Cabin image could not be uploaded");
  }

  // 2. Build the whole query, then await it once
  let query = supabase.from("cabins");

  if (!id) query = query.insert([{ ...newCabin, image: imagePath }]);
  else query = query.update({ ...newCabin, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error(`Cabin could not be ${id ? "updated" : "created"}`);
  }

  return data;
};
