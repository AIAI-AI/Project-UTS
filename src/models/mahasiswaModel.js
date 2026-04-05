let mahasiswa = [
  { id: 1, nama: "Budi", nim: "12345" },
];

// Get semua data
export const getAll = () => mahasiswa;

// Get berdasarkan ID
export const getById = (id) => {
  return mahasiswa.find((m) => m.id == id);
};

// Create data baru
export const create = (data) => {
  const newData = {
    id: Date.now(),
    ...data,
  };

  mahasiswa.push(newData);
  return newData;
};

// Update data
export const update = (id, data) => {
  let updated = null;

  mahasiswa = mahasiswa.map((m) => {
    if (m.id == id) {
      updated = { ...m, ...data };
      return updated;
    }
    return m;
  });

  return updated;
};

// Hapus data
export const remove = (id) => {
  const before = mahasiswa.length;
  mahasiswa = mahasiswa.filter((m) => m.id != id);
 
  return mahasiswa.length < before; 
};
