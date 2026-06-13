import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { mockGifs } from "./mock-data/gifs-mock";
import { GifList } from "./gifs/components/GifList";
import { useState } from "react";

export const GifsApp = () => {
  const [previousSearches, setPreviousSearches] = useState<string[]>([
    "gatos",
    "perros",
    "memes",
  ]);

  const handleSearch = (search: string) => {
    console.log("Buscando gifs para:", search);
  };

  return (
    <>
      <CustomHeader
        title="Buscador de Gifs"
        subtitle="Descubre y comparte el gif perfecto"
      />

      <SearchBar placeholder="Buscar gifs" />

      <PreviousSearches
        searches={previousSearches}
        onLabelClick={handleSearch}
      />

      <GifList gifs={mockGifs} />
    </>
  );
};
