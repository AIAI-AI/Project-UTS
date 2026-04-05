import prisma from "../config/prisma.js";

// Get semua data
export const getAll = async () => {
  return await prisma.mahasiswa.findMany();
};

// Get berdasarkan ID
export const getById = async (id) => {
  return await prisma.mahasiswa.findUnique({
    where: { id: Number(id) },
  });
};

// Create data baru
export const create = async (data) => {
  return await prisma.mahasiswa.create({ data });
};

// Update data
export const update = async (id, data) => {
  return await prisma.mahasiswa.update({
    where: { id: Number(id) },
    data,
  });
};

// Hapus data
export const remove = async (id) => {
  return await prisma.mahasiswa.delete({
    where: { id: Number(id) },
  });
};