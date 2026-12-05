import { createClient } from "@/lib/supabase/client";
import type { Announcement } from "@/types/announcement";
import type { AnnouncementFormValues } from "@/lib/validations/announcement";

type Row = {
  id: string;
  title: string;
  body: string;
  is_published: boolean;
  created_at: string;
};

const COLUMNS = "id, title, body, is_published, created_at";

function toAnnouncement(row: Row): Announcement {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    isPublished: row.is_published,
    createdAt: row.created_at,
  };
}

// Para sa publiko: nailathala lang, kahit staff ang nakabukas
export async function listPublishedAnnouncements(
  limit = 3
): Promise<Announcement[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("announcements")
    .select(COLUMNS)
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi makuha ang mga abiso.");
  }

  return ((data ?? []) as Row[]).map(toAnnouncement);
}

// Para sa staff: lahat, kasama ang hindi nailathala
export async function listAllAnnouncements(): Promise<Announcement[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("announcements")
    .select(COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi makuha ang listahan ng mga abiso. Subukan ulit.");
  }

  return ((data ?? []) as Row[]).map(toAnnouncement);
}

export async function createAnnouncement(values: AnnouncementFormValues) {
  const supabase = createClient();

  const { error } = await supabase.from("announcements").insert({
    title: values.title,
    body: values.body,
    is_published: values.isPublished,
  });

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi na-post ang abiso. Subukan ulit.");
  }
}

export async function updateAnnouncement(
  id: string,
  values: AnnouncementFormValues
) {
  const supabase = createClient();

  const { error } = await supabase
    .from("announcements")
    .update({
      title: values.title,
      body: values.body,
      is_published: values.isPublished,
    })
    .eq("id", id);

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi na-save ang mga pagbabago. Subukan ulit.");
  }
}

export async function setAnnouncementPublished(
  id: string,
  isPublished: boolean
) {
  const supabase = createClient();

  const { error } = await supabase
    .from("announcements")
    .update({ is_published: isPublished })
    .eq("id", id);

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi napalitan ang katayuan ng abiso. Subukan ulit.");
  }
}

export async function deleteAnnouncement(id: string) {
  const supabase = createClient();

  const { error } = await supabase.from("announcements").delete().eq("id", id);

  if (error) {
    console.error("Supabase error:", error.message);
    throw new Error("Hindi nabura ang abiso. Subukan ulit.");
  }
}
