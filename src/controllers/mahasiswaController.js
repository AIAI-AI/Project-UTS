import { render } from "../config/viewEngine";
import * as model from "../models/mahasiswaModel";

// LIST
export const index = async (c) => {
  const data = model.getAll();

  const success = c.req.query("success");
  const error = c.req.query("error");

  return c.html(
    await render(
      "mahasiswa/index",
      {
        title: "Data Mahasiswa",
        mahasiswa: data,
        success,
        error,
      },
      c
    )
  );
};

// FORM CREATE
export const createForm = async (c) => {
  return c.html(
    await render(
      "mahasiswa/create",
      {
        title: "Tambah Mahasiswa",
      },
      c
    )
  );
};

// STORE
export const store = async (c) => {
  const body = await c.req.parseBody();

  // VALIDASI
  if (!body.nama || !body.nim) {
    return c.redirect("/mahasiswa/create?error=Semua field wajib diisi");
  }

  model.create({
    nama: body.nama,
    nim: body.nim,
  });

  return c.redirect("/mahasiswa?success=Data berhasil ditambahkan");
};

// FORM EDIT
export const editForm = async (c) => {
  const id = Number(c.req.param("id"));
  const data = model.getById(id);

  if (!data) {
    return c.redirect("/mahasiswa?error=Data tidak ditemukan");
  }

  return c.html(
    await render(
      "mahasiswa/edit",
      {
        title: "Edit Mahasiswa",
        mhs: data,
      },
      c
    )
  );
};

// UPDATE
export const updateData = async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.parseBody();

  if (!body.nama || !body.nim) {
    return c.redirect(`/mahasiswa/edit/${id}?error=Field tidak boleh kosong`);
  }

  const updated = model.update(id, {
    nama: body.nama,
    nim: body.nim,
  });

  if (!updated) {
    return c.redirect("/mahasiswa?error=Gagal update data");
  }

  return c.redirect("/mahasiswa?success=Data berhasil diupdate");
};

// DELETE
export const destroy = async (c) => {
  const id = Number(c.req.param("id"));

  const deleted = model.remove(id);

  if (!deleted) {
    return c.redirect("/mahasiswa?error=Data tidak ditemukan");
  }

  return c.redirect("/mahasiswa?success=Data berhasil dihapus");
};
