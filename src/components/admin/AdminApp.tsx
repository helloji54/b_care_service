"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getSupabase, toEmail, publicImageUrl, IMAGE_BUCKET } from "@/lib/supabase";
import { compressImage } from "@/lib/image";
import { input, btnPrimary, btnGhost, label, slugify, uniqueSlug } from "./ui";
import ServicesAdmin from "./ServicesAdmin";
import { optimizedSrc } from "@/data/parts";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}
// Public Cloudflare Turnstile site key. The secret key lives only inside Supabase.
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Img = { id: string; storage_path: string; sort_order: number };
type Part = {
  id: string;
  slug: string;
  title: string;
  sku: string | null;
  description: string | null;
  model_name: string | null;
  fits_text: string | null;
  brand_id: string;
  category_id: string;
  quality_grade: string;
  price_inr: number;
  stock_quantity: number;
  stock_status: string;
  is_published: boolean;
  warranty_value: number | null;
  warranty_unit: "month" | "year" | null;
  product_images: Img[];
};
type Opt = { id: string; name: string };




// Never wait forever on the network: give up after a few seconds so the screen can show a message.
function withTimeout<T>(p: PromiseLike<T>, ms = 10000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    Promise.resolve(p).then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      }
    );
  });
}

// crypto.randomUUID only exists on https or localhost, so fall back when testing from a phone over plain http.
function uid(): string {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

const GRADES = ["OEM Grade", "Service Pack", "Original Pull"];

type Gate = "loading" | "out" | "denied" | "admin" | "error";

export default function AdminApp() {
  const [gate, setGate] = useState<Gate>("loading");

  const check = useCallback(async () => {
    try {
      const sb = getSupabase();
      const { data } = await withTimeout(sb.auth.getSession());
      if (!data.session) return setGate("out");
      const { data: ok, error } = await withTimeout(sb.rpc("is_admin"));
      if (error) return setGate("error");
      setGate(ok === true ? "admin" : "denied");
    } catch {
      setGate("error");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load on mount
    void check();
  }, [check]);

  async function signOut() {
    await getSupabase().auth.signOut();
    setGate("out");
  }

  return (
    <div className="bg-light-surface-container-low text-light-on-surface font-body min-h-screen">
      {gate === "loading" && <p className="p-lg text-body-md">Loading...</p>}
      {gate === "error" && (
        <div className="p-lg flex flex-col gap-md max-w-[420px] mx-auto">
          <p className="text-body-md">Could not reach the database. Check your internet and try again.</p>
          <button
            className={btnPrimary}
            onClick={() => {
              setGate("loading");
              void check();
            }}
          >
            Try again
          </button>
        </div>
      )}
      {gate === "out" && <Login onDone={check} />}
      {gate === "denied" && (
        <div className="p-lg flex flex-col gap-md max-w-[420px] mx-auto">
          <p className="text-body-md">This account is not an admin.</p>
          <button className={btnGhost} onClick={signOut}>
            Sign out
          </button>
        </div>
      )}
      {gate === "admin" && <Dashboard onSignOut={signOut} />}
    </div>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef("");

  useEffect(() => {
    if (!TURNSTILE_KEY) return;
    let cancelled = false;
    const mount = () => {
      if (cancelled || !boxRef.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(boxRef.current, {
        sitekey: TURNSTILE_KEY,
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    if (window.turnstile) mount();
    else {
      let sc = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
      if (!sc) {
        sc = document.createElement("script");
        sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        sc.async = true;
        sc.dataset.turnstile = "1";
        document.head.appendChild(sc);
      }
      sc.addEventListener("load", mount);
    }
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = "";
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (TURNSTILE_KEY && !token) return setErr("Complete the security check first.");
    setBusy(true);
    try {
      const { error } = await getSupabase().auth.signInWithPassword({
        email: toEmail(id),
        password: pw,
        options: TURNSTILE_KEY ? { captchaToken: token } : undefined,
      });
      if (error) {
        const m = error.message.toLowerCase();
        if (m.includes("invalid login")) setErr("Wrong user ID or password.");
        else if (m.includes("confirm")) setErr("This user is not confirmed yet. Confirm it in Supabase > Authentication > Users.");
        else if (m.includes("captcha")) setErr("Security check failed. Turn off CAPTCHA in Supabase or set the site key.");
        else if (m.includes("rate") || error.status === 429) setErr("Too many tries. Wait a few minutes and try again.");
        else setErr("Sign in failed: " + error.message);
        // a Turnstile token works only once
        if (TURNSTILE_KEY && widgetId.current) window.turnstile?.reset(widgetId.current);
        setToken("");
      } else onDone();
    } catch {
      setErr("Could not sign in. Try again.");
    }
    setBusy(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-md">
      <div className="w-full max-w-[420px] flex flex-col gap-lg">
        <div className="flex flex-col gap-xs text-center">
          <h1 className="font-headline text-headline-lg-mobile">B Care Service Admin</h1>
          <p className="text-body-md text-light-on-surface-variant">Sign in to manage spare parts.</p>
        </div>
        <form onSubmit={submit} className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className={label}>User ID or email</span>
            <input className={input} value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" autoCapitalize="none" required />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Password</span>
            <div className="flex gap-sm">
              <input className={input} type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required />
              <button type="button" className={btnGhost} onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </label>
          {TURNSTILE_KEY && <div ref={boxRef} />}
          {err && <p role="alert" className="text-body-md text-light-error">{err}</p>}
          <button className={btnPrimary} disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const [parts, setParts] = useState<Part[]>([]);
  const [brands, setBrands] = useState<Opt[]>([]);
  const [cats, setCats] = useState<Opt[]>([]);
  const [editing, setEditing] = useState<Part | "new" | null>(null);
  const [managing, setManaging] = useState(false);
  const [servicesView, setServicesView] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const sb = getSupabase();
    const [p, b, c] = await Promise.all([
      sb
        .from("products")
        .select(
          "id,slug,title,sku,description,model_name,fits_text,brand_id,category_id,quality_grade,price_inr,stock_quantity,stock_status,is_published,warranty_value,warranty_unit,product_images(id,storage_path,sort_order)"
        )
        .order("created_at", { ascending: false }),
      sb.from("brands").select("id,name").order("sort_order"),
      sb.from("categories").select("id,name").order("sort_order"),
    ]);
    if (p.error || b.error || c.error) setMsg((p.error || b.error || c.error)!.message);
    else setMsg("");
    setParts((p.data as Part[]) ?? []);
    setBrands((b.data as Opt[]) ?? []);
    setCats((c.data as Opt[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial data load on mount
    void load();
  }, [load]);

  async function remove(part: Part) {
    if (!window.confirm(`Delete "${part.title}"? This cannot be undone.`)) return;
    const sb = getSupabase();
    const paths = part.product_images.map((i) => i.storage_path);
    if (paths.length) await sb.storage.from(IMAGE_BUCKET).remove(paths);
    const { error } = await sb.from("products").delete().eq("id", part.id);
    if (error) setMsg(error.message);
    else await load();
  }

  async function togglePublish(part: Part) {
    const { error } = await getSupabase().from("products").update({ is_published: !part.is_published }).eq("id", part.id);
    if (error) setMsg(error.message);
    else await load();
  }

  if (servicesView) return <ServicesAdmin onBack={() => setServicesView(false)} />;

  if (managing) {
    return (
      <Manage
        brands={brands}
        cats={cats}
        onBack={async () => {
          setManaging(false);
          await load();
        }}
      />
    );
  }

  if (editing) {
    return (
      <PartForm
        part={editing === "new" ? null : editing}
        brands={brands}
        cats={cats}
        onCancel={() => setEditing(null)}
        onSaved={async () => {
          setEditing(null);
          await load();
        }}
      />
    );
  }

  const brandName = (id: string) => brands.find((b) => b.id === id)?.name ?? "";
  const catName = (id: string) => cats.find((c) => c.id === id)?.name ?? "";

  return (
    <main className="max-w-[1000px] mx-auto p-md flex flex-col gap-md">
      <header className="flex items-center justify-between gap-sm flex-wrap">
        <h1 className="font-headline text-headline-lg-mobile">Spare parts</h1>
        <div className="flex gap-sm">
          <button className={btnPrimary} onClick={() => setEditing("new")}>
            Add part
          </button>
          <button className={btnGhost} onClick={() => setManaging(true)}>
            Brands and categories
          </button>
          <button className={btnGhost} onClick={() => setServicesView(true)}>
            Repair services
          </button>
          <button className={btnGhost} onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </header>
      {msg && <p role="alert" className="text-body-md text-light-error">{msg}</p>}
      {loading && <p className="text-body-md">Loading...</p>}
      {!loading && parts.length === 0 && (
        <p className="text-body-md text-light-on-surface-variant">No parts yet. Tap Add part to create the first one.</p>
      )}
      <ul className="flex flex-col gap-sm">
        {parts.map((p) => {
          const img = [...p.product_images].sort((a, b) => a.sort_order - b.sort_order)[0];
          return (
            <li key={p.id} className="bg-light-surface border border-light-outline-variant rounded p-md flex gap-md items-center flex-wrap">
              <div className="w-16 h-16 rounded-sm bg-light-surface-container overflow-hidden shrink-0">
                {img && <img src={optimizedSrc(publicImageUrl(img.storage_path), 128)} alt="" width={64} height={64} className="w-full h-full object-cover" loading="lazy" />}
              </div>
              <div className="flex-1 min-w-[180px] flex flex-col gap-xs">
                <span className="font-title text-title-md">{p.title}</span>
                <span className="text-body-sm text-light-on-surface-variant">
                  {brandName(p.brand_id)} / {catName(p.category_id)} / {p.quality_grade}
                </span>
                <span className="text-body-sm">
                  Rs {p.price_inr} | Stock {p.stock_quantity} | {p.is_published ? "Live on site" : "Hidden"}
                  {p.warranty_value ? ` | Warranty ${p.warranty_value} ${p.warranty_unit}${p.warranty_value > 1 ? "s" : ""}` : ""}
                </span>
              </div>
              <div className="flex gap-sm flex-wrap">
                <button className={btnGhost} onClick={() => togglePublish(p)}>
                  {p.is_published ? "Hide" : "Publish"}
                </button>
                <button className={btnGhost} onClick={() => setEditing(p)}>
                  Edit
                </button>
                <button className={btnGhost} onClick={() => remove(p)}>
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

function PartForm({
  part,
  brands,
  cats,
  onCancel,
  onSaved,
}: {
  part: Part | null;
  brands: Opt[];
  cats: Opt[];
  onCancel: () => void;
  onSaved: () => void;
}) {
  const [title, setTitle] = useState(part?.title ?? "");
  const [brandId, setBrandId] = useState(part?.brand_id ?? brands[0]?.id ?? "");
  const [catId, setCatId] = useState(part?.category_id ?? cats[0]?.id ?? "");
  const [grade, setGrade] = useState(part?.quality_grade ?? GRADES[0]);
  const [model, setModel] = useState(part?.model_name ?? "");
  const [fits, setFits] = useState(part?.fits_text ?? "");
  const [price, setPrice] = useState(part ? String(part.price_inr) : "");
  const [stock, setStock] = useState(part ? String(part.stock_quantity) : "");
  const [sku, setSku] = useState(part?.sku ?? "");
  const [desc, setDesc] = useState(part?.description ?? "");
  const [published, setPublished] = useState(part?.is_published ?? true);
  const [hasWarranty, setHasWarranty] = useState(!!part?.warranty_value);
  const [wValue, setWValue] = useState(part?.warranty_value ? String(part.warranty_value) : "");
  const [wUnit, setWUnit] = useState<"month" | "year">(part?.warranty_unit ?? "month");
  const [existing, setExisting] = useState<Img[]>(part?.product_images ?? []);
  const [removed, setRemoved] = useState<Img[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const total = existing.length + files.length;

  function pick(list: FileList | null) {
    if (!list) return;
    const room = 3 - total;
    setFiles([...files, ...Array.from(list).slice(0, Math.max(0, room))]);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const priceN = Number(price);
    const stockN = Number(stock);
    const wN = Number(wValue);
    if (!title.trim()) return setErr("Enter the part name.");
    if (!brandId || !catId) return setErr("Choose a brand and a category.");
    if (!Number.isFinite(priceN) || priceN < 0) return setErr("Enter a valid price.");
    if (!Number.isInteger(stockN) || stockN < 0) return setErr("Enter stock as a whole number.");
    if (hasWarranty && (!Number.isInteger(wN) || wN <= 0)) return setErr("Enter the warranty length as a whole number.");

    setBusy(true);
    try {
      const sb = getSupabase();
      const payload = {
        title: title.trim(),
        brand_id: brandId,
        category_id: catId,
        quality_grade: grade,
        model_name: model.trim() || null,
        fits_text: fits.trim() || null,
        price_inr: priceN,
        stock_quantity: stockN,
        sku: sku.trim() || null,
        description: desc.trim() || null,
        is_published: published,
        warranty_value: hasWarranty ? wN : null,
        warranty_unit: hasWarranty ? wUnit : null,
      };
      let id = part?.id;
      if (id) {
        const { error } = await sb.from("products").update(payload).eq("id", id);
        if (error) throw error;
      } else {
        const slug = `${slugify(payload.title)}-${Math.random().toString(36).slice(2, 6)}`;
        const { data, error } = await sb.from("products").insert({ ...payload, slug }).select("id").single();
        if (error) throw error;
        id = data.id as string;
      }
      for (const img of removed) {
        await sb.storage.from(IMAGE_BUCKET).remove([img.storage_path]);
        await sb.from("product_images").delete().eq("id", img.id);
      }
      let order = existing.length;
      for (const f of files) {
        const blob = await compressImage(f);
        const path = `${id}/${uid()}.${blob.type === "image/webp" ? "webp" : "jpg"}`;
        const up = await sb.storage.from(IMAGE_BUCKET).upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
        if (up.error) throw up.error;
        const ins = await sb.from("product_images").insert({ product_id: id, storage_path: path, alt_text: payload.title, sort_order: order++ });
        if (ins.error) throw ins.error;
      }
      onSaved();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not save. Try again.");
      setBusy(false);
    }
  }

  return (
    <main className="max-w-[640px] mx-auto p-md flex flex-col gap-md">
      <h1 className="font-headline text-headline-lg-mobile">{part ? "Edit part" : "Add part"}</h1>
      <form onSubmit={save} className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
        <label className="flex flex-col gap-xs">
          <span className={label}>Part name</span>
          <input className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="iPhone 13 Battery" />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className={label}>Brand</span>
            <select className={input} value={brandId} onChange={(e) => setBrandId(e.target.value)}>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Category</span>
            <select className={input} value={catId} onChange={(e) => setCatId(e.target.value)}>
              {cats.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Quality grade</span>
            <select className={input} value={grade} onChange={(e) => setGrade(e.target.value)}>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Phone model</span>
            <input className={input} value={model} onChange={(e) => setModel(e.target.value)} placeholder="iPhone 13" />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Model numbers (optional)</span>
            <input className={input} value={fits} onChange={(e) => setFits(e.target.value)} placeholder="A2482, A2633" />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>SKU (optional)</span>
            <input className={input} value={sku} onChange={(e) => setSku(e.target.value)} />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Price (Rs)</span>
            <input className={input} inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="flex flex-col gap-xs">
            <span className={label}>Stock quantity</span>
            <input className={input} inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} />
          </label>
        </div>
        <label className="flex flex-col gap-xs">
          <span className={label}>Description (optional)</span>
          <textarea className={input} rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
        </label>

        <div className="flex flex-col gap-sm border border-light-outline-variant rounded-sm p-md">
          <label className="flex items-center gap-sm">
            <input type="checkbox" checked={hasWarranty} onChange={(e) => setHasWarranty(e.target.checked)} />
            <span className={label}>This product has warranty</span>
          </label>
          {hasWarranty && (
            <div className="flex gap-sm">
              <input className={input} inputMode="numeric" placeholder="Length, for example 6" value={wValue} onChange={(e) => setWValue(e.target.value)} />
              <select className={input} value={wUnit} onChange={(e) => setWUnit(e.target.value as "month" | "year")}>
                <option value="month">Month</option>
                <option value="year">Year</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-sm">
          <span className={label}>Photos (up to 3, shrunk automatically)</span>
          <div className="flex gap-sm flex-wrap">
            {existing.map((img) => (
              <div key={img.id} className="relative w-24 h-24 rounded-sm overflow-hidden border border-light-outline-variant">
                <img src={publicImageUrl(img.storage_path)} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  className="absolute bottom-0 inset-x-0 bg-light-surface text-label-sm py-xs border-t border-light-outline-variant"
                  onClick={() => {
                    setExisting(existing.filter((i) => i.id !== img.id));
                    setRemoved([...removed, img]);
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
            {files.map((f, i) => (
              <div key={i} className="relative w-24 h-24 rounded-sm overflow-hidden border border-light-outline-variant">
                <img src={URL.createObjectURL(f)} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  className="absolute bottom-0 inset-x-0 bg-light-surface text-label-sm py-xs border-t border-light-outline-variant"
                  onClick={() => setFiles(files.filter((_, j) => j !== i))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          {total < 3 && (
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => { pick(e.target.files); e.target.value = ""; }} />
          )}
          <span className="text-body-sm text-light-on-surface-variant">No photo? The site shows a category picture automatically.</span>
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

function Manage({ brands, cats, onBack }: { brands: Opt[]; cats: Opt[]; onBack: () => void }) {
  const [bList, setB] = useState(brands);
  const [cList, setC] = useState(cats);
  const [bName, setBName] = useState("");
  const [cName, setCName] = useState("");
  const [msg, setMsg] = useState("");
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");

  async function rename(table: "brands" | "categories", item: Opt, list: Opt[]) {
    const n = editName.trim();
    if (!n) return setMsg("Name cannot be empty.");
    if (list.some((x) => x.id !== item.id && x.name.toLowerCase() === n.toLowerCase())) return setMsg(`"${n}" already exists.`);
    const { error } = await getSupabase().from(table).update({ name: n }).eq("id", item.id);
    if (error) return setMsg(error.message);
    setMsg("");
    const next = list.map((x) => (x.id === item.id ? { ...x, name: n } : x));
    if (table === "brands") setB(next);
    else setC(next);
    setEditId("");
  }

  async function add(table: "brands" | "categories", name: string, list: Opt[]) {
    const n = name.trim();
    if (!n) return setMsg("Enter a name first.");
    if (list.some((x) => x.name.toLowerCase() === n.toLowerCase())) return setMsg(`"${n}" already exists.`);
    const slug = uniqueSlug(n);
    const { data, error } = await getSupabase()
      .from(table)
      .insert({ name: n, slug, sort_order: list.length + 1 })
      .select("id,name")
      .single();
    if (error) return setMsg(error.message);
    setMsg("");
    if (table === "brands") {
      setB([...list, data as Opt]);
      setBName("");
    } else {
      setC([...list, data as Opt]);
      setCName("");
    }
  }

  async function del(table: "brands" | "categories", item: Opt) {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    const { error } = await getSupabase().from(table).delete().eq("id", item.id);
    if (error) return setMsg("Cannot delete: parts still use this. Move or delete those parts first.");
    setMsg("");
    if (table === "brands") setB(bList.filter((x) => x.id !== item.id));
    else setC(cList.filter((x) => x.id !== item.id));
  }

  const col = (title: string, table: "brands" | "categories", list: Opt[], val: string, setVal: (v: string) => void) => (
    <section className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
      <h2 className="font-title text-title-md">{title}</h2>
      <div className="flex gap-sm">
        <input className={input} value={val} onChange={(e) => setVal(e.target.value)} placeholder={table === "brands" ? "New brand name" : "New category name"} />
        <button className={btnPrimary} onClick={() => add(table, val, list)}>
          Add
        </button>
      </div>
      <ul className="flex flex-col gap-xs">
        {list.map((x) => (
          <li key={x.id} className="flex items-center justify-between gap-sm border-b border-light-surface-container py-xs">
            {editId === x.id ? (
              <>
                <input className={input} value={editName} onChange={(e) => setEditName(e.target.value)} autoFocus />
                <button className={btnPrimary} onClick={() => rename(table, x, list)}>
                  Save
                </button>
                <button className={btnGhost} onClick={() => setEditId("")}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="text-body-md flex-1">{x.name}</span>
                <button
                  className={btnGhost}
                  onClick={() => {
                    setEditId(x.id);
                    setEditName(x.name);
                  }}
                >
                  Edit
                </button>
                <button className={btnGhost} onClick={() => del(table, x)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main className="max-w-[900px] mx-auto p-md flex flex-col gap-md">
      <header className="flex items-center justify-between gap-sm flex-wrap">
        <h1 className="font-headline text-headline-lg-mobile">Brands and categories</h1>
        <button className={btnGhost} onClick={onBack}>
          Back to parts
        </button>
      </header>
      <p className="text-body-md text-light-on-surface-variant">
        Add a brand, then a category, then pick them when you add a part. A category shows under a brand on the website once that brand has a part in it.
      </p>
      {msg && <p role="alert" className="text-body-md text-light-error">{msg}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {col("Brands", "brands", bList, bName, setBName)}
        {col("Categories", "categories", cList, cName, setCName)}
      </div>
    </main>
  );
}
