import ejs from "ejs";
import { readFile } from "fs/promises";


export const render = async (view, data = {}, c = null) => {
  try {
    // Path file
    const viewPath = `./src/views/${view}.ejs`;
    const layoutPath = `./src/views/layout.ejs`;


    // Baca file
    const viewTemplate = await readFile(viewPath, "utf-8");
    const layoutTemplate = await readFile(layoutPath, "utf-8");


    // Render konten utama
    const content = ejs.render(viewTemplate, data);


    // Render layout + inject body
    return ejs.render(layoutTemplate, {
      ...data,
      body: content,
      currentPath: c?.req?.path || "",
    });


  } catch (error) {
    console.error("Render error:", error);
    return "Internal Server Error";
  }
};

