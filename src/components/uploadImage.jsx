import { supabase } from "../supabase";

export async function uploadImage(file) {
  const fileName = `hero_${Date.now()}_${file.name}`;

  const { error } = await supabase.storage
    .from("storeimg")
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from("storeimg")
    .getPublicUrl(fileName);

  return data.publicUrl;
}
