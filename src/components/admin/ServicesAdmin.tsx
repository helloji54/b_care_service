"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabase, publicImageUrl, IMAGE_BUCKET } from "@/lib/supabase";
import { compressImage } from "@/lib/image";
import { optimizedSrc } from "@/data/parts";
import { AVAILABILITY_LABEL, serviceImage, type Availability } from "@/data/services";
import { input, btnPrimary, btnGhost, label, uniqueSlug } from "./ui";

type Row = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  availability: Availability;
  typical_time: string | null;
  image_path: string | null;
  sort_order: number;
  is_published: boolean;
};

function uid(): string {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function thumbSrc(image: string | null): string {
  const img = serviceImage(image ?? "");
  if (!img) return "";
  if (img.kind === "local") return `/images/photos/${img.id}-640.webp`;
  return optimizedSrc(publicImageUrl(img.path), 128);
}

// A photo stored in Supabase Storage (not one shipped with the site) can be deleted from storage.
const isStored = (p: string | null) => !!p && !p.startsWith("local:");

export default function ServicesAdmin({ onBack }: { onBack: () => void }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await getSupabase()
      .from("services")
      .select("id,slug,name,summary,availability,typical_time,image_path,sort_order,is_published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    setMsg(error ? error.message : "");
    setRows((data as Row[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load on mount
    void load();
  }, [load]);

  async function move(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[index], next[j]] = [next[j], next[index]];
    const sb = getSupabase();
    for (let i = 0; i < next.length; i++) {
      if (next[i].sort_order !== i + 1) {
        const { error } = await sb.from("services").update({ sort_order: i + 1 }).eq("id", next[i].id);
        if (error) return setMsg(error.message);
      }
    }
    await load();
  }

  async function togglePublish(r: Row) {
    const { error } = await getSupabase().from("services").update({ is_published: !r.is_published }).eq("id", r.id);
    if (error) setMsg(error.message);
    else await load();
  }

  async function remove(r: Row) {
    if (!window.confirm(`Delete "${r.name}"? This cannot be undone.`)) return;
    const sb = getSupabase();
    if (isStored(r.image_path)) await sb.storage.from(IMAGE_BUCKET).remove([r.image_path as string]);
    const { error } = await sb.from("services").delete().eq("id", r.id);
    if (error) setMsg(error.message);
    else await load();
  }

  if (editing) {
    return (
      <ServiceForm
        row={editing === "new" ? null : editing}
        nextOrder={rows.length + 1}
        onCancel={() => setEditing(null)}
        onSaved={async () => {
          setEditing(null);
          await load();
        }}
      />
    );
  }

  return (
    <main className="max-w-[1000px] mx-auto p-md flex flex-col gap-md">
      <header className="flex items-center justify-between gap-sm flex-wrap">
        <h1 className="font-headline text-headline-lg-mobile">Repair services</h1>
        <div className="flex gap-sm">
          <button className={btnPrimary} onClick={() => setEditing("new")}>
            Add service
          </button>
          <button className={btnGhost} onClick={onBack}>
            Back to parts
          </button>
        </div>
      </header>
      <p className="text-body-md text-light-on-surface-variant">
        These are the repairs shown on the Repair services page and the home page (first 3). Use Up and Down to change the order.
      </p>
      {msg && <p role="alert" className="text-body-md text-light-error">{msg}</p>}
      {loading && <p className="text-body-md">Loading...</p>}
      {!loading && rows.length === 0 && <p className="text-body-md text-light-on-surface-variant">No services yet. Tap Add service.</p>}
      <ul className="flex flex-col gap-sm">
        {rows.map((r, i) => {
          const t = thumbSrc(r.image_path);
          return (
            <li key={r.id} className="bg-light-surface border border-light-outline-variant rounded p-md flex gap-md items-center flex-wrap">
              <div className="w-16 h-16 rounded-sm bg-light-surface-container overflow-hidden shrink-0">
                {t && <img src={t} alt="" width={64} height={64} className="w-full h-full object-cover" loading="lazy" />}
              </div>
              <div className="flex-1 min-w-[180px] flex flex-col gap-xs">
                <span className="font-title text-title-md">{r.name}</span>
                <span className="text-body-sm text-light-on-surface-variant">
                  {AVAILABILITY_LABEL[r.availability]}
                  {r.typical_time ? ` | ${r.typical_time}` : ""} | {r.is_published ? "Live on site" : "Hidden"}
                </span>
              </div>
              <div className="flex gap-sm flex-wrap">
                <button className={btnGhost} onClick={() => move(i, -1)} disabled={i === 0}>
                  Up
                </button>
                <button className={btnGhost} onClick={() => move(i, 1)} disabled={i === rows.length - 1}>
                  Down
                </button>
                <button className={btnGhost} onClick={() => togglePublish(r)}>
                  {r.is_published ? "Hide" : "Publish"}
                </button>
                <button className={btnGhost} onClick={() => setEditing(r)}>
                  Edit
                </button>
                <button className={btnGhost} onClick={() => remove(r)}>
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function ServiceForm({
  row,
  nextOrder,
  onCancel,
  onSaved,
}: {
  row: Row | null;
  nextOrder: number;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(row?.name ?? "");
  const [summary, setSummary] = useState(row?.summary ?? "");
  const [time, setTime] = useState(row?.typical_time ?? "");
  const [availability, setAvailability] = useState<Availability>(row?.availability ?? "both");
  const [published, setPublished] = useState(row?.is_published ?? true);
  const [image, setImage] = useState<string | null>(row?.image_path ?? null);
  const [file, setFile] = useState<File | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!name.trim()) return setErr("Enter the repair name.");
    setBusy(true);
    try {
      const sb = getSupabase();
      const base = {
        name: name.trim(),
        summary: summary.trim() || null,
        typical_time: time.trim() || null,
        availability,
        is_published: published,
      };
      let id = row?.id;
      if (id) {
        const { error } = await sb.from("services").update(base).eq("id", id);
        if (error) throw error;
      } else {
        const { data, error } = await sb
          .from("services")
          .insert({ ...base, slug: uniqueSlug(base.name), sort_order: nextOrder })
          .select("id")
          .single();
        if (error) throw error;
        id = data.id as string;
      }

      // Photo: removed, replaced, or kept.
      const oldPath = row?.image_path ?? null;
      let newPath: string | null = image;
      if (file) {
        const blob = await compressImage(file);
        const path = `services/${id}/${uid()}.${blob.type === "image/webp" ? "webp" : "jpg"}`;
        const up = await sb.storage.from(IMAGE_BUCKET).upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
        if (up.error) throw up.error;
        newPath = path;
      }
      if (newPath !== oldPath) {
        const { error } = await sb.from("services").update({ image_path: newPath }).eq("id", id);
        if (error) throw error;
        if (isStored(oldPath)) await sb.storage.from(IMAGE_BUCKET).remove([oldPath as string]);
      }
      onSaved();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not save. Try again.");
      setBusy(false);
    }
  }

  const preview = file ? URL.createObjectURL(file) : thumbSrc(image);

  return (
    <main className="max-w-[640px] mx-auto p-md flex flex-col gap-md">
      <h1 className="font-headline text-headline-lg-mobile">{row ? "Edit service" : "Add service"}</h1>
      <form onSubmit={save} className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
        <label className="flex flex-col gap-xs">
          <span className={label}>Repair name</span>
          <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Speaker Repair" />
        </label>
        <label className="flex flex-col gap-xs">
          <span className={label}>Short description</span>
          <textarea className={input} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="What is fixed and what the customer can expect." />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className={label}>Typical time (optional)</span>
            <input className={input} value={time} onChange={(e) => setTime(e.target.value)} placeholder="45-60 min" />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Where</span>
            <select className={input} value={availability} onChange={(e) => setAvailability(e.target.value as Availability)}>
              <option value="both">In-shop and doorstep</option>
              <option value="in_shop">In-shop only</option>
              <option value="doorstep">Doorstep only</option>
            </select>
          </label>
        </div>

        <div className="flex flex-col gap-sm">
          <span className={label}>Photo (optional, shrunk automatically)</span>
          {preview && (
            <div className="relative w-32 h-24 rounded-sm overflow-hidden border border-light-outline-variant">
              <img src={preview} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                className="absolute bottom-0 inset-x-0 bg-light-surface text-label-sm py-xs border-t border-light-outline-variant"
                onClick={() => {
                  setFile(null);
                  setImage(null);
                }}
              >
                Remove
              </button>
            </div>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              e.target.value = "";
            }}
          />
        </div>

        <label className="flex items-center gap-sm">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          <span className={label}>Show on website</span>
        </label>

        {err && <p role="alert" className="text-body-md text-light-error">{err}</p>}
        <div className="flex gap-sm">
          <button className={btnPrimary} disabled={busy}>
            {busy ? "Saving..." : "Save"}
          </button>
          <button type="button" className={btnGhost} onClick={onCancel} disabled={busy}>
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
