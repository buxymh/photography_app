import { useEffect, useMemo, useState } from "react";

import { getAllPhotos } from "../api/photos.api";
import { getAllCategories } from "../api/categories.api";

import PageContainer from "../components/layout/PageContainer";
import PageHeader from "../components/layout/PageHeader";
import { lenis } from "../lib/lenis";
import SearchBar from "../components/explore/SearchBar";
import CategoryChips from "../components/explore/CategoryChips";

import PhotoGrid from "../components/photo/PhotoGrid";
import PhotoDetail from "../components/photo/PhotoDetails";
import EmptyState from "../components/layout/EmptyState";
import ErrorState from "../components/layout/ErrorState";

function Explore() {
  const [photos, setPhotos] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedPhotoId, setSelectedPhotoId] =
    useState(null);

  const [search, setSearch] = useState("");
  const [error, setError] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [loading, setLoading] = useState(true);  

function loadExplore() {
  Promise.all([
    getAllPhotos(),
    getAllCategories(),
  ])
    .then(([photosRes, categoriesRes]) => {
      setPhotos(photosRes.data);

      setCategories([
        { id: "all", name: "All" },
        ...categoriesRes.data,
      ]);

      setError(false);
    })
    .catch(() => {
      setError(true);
    })
    .finally(() => {
      setLoading(false);
    });
}

useEffect(() => {
  loadExplore();
}, []);

useEffect(() => {
  loadExplore();
}, []);

useEffect(() => {
  if (loading) return;

  const timeout = setTimeout(() => {
    lenis.resize();
  }, 50);

  return () => clearTimeout(timeout);
}, [loading]);

const filteredPhotos = useMemo(() => {
  return photos.filter((photo) => {
    const matchesSearch =
      photo.description
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      photo.users.username
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      photo.categories?.name === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}, [photos, search, selectedCategory]);

if (loading) {
  return (
    <PageContainer>
      <PageHeader title="Explore" />

      {/* Search */}

      <div className="mt-5 max-w-2xl">
        <div className="h-12 rounded-full bg-line animate-pulse" />
      </div>

      {/* Categories */}

      <div className="mt-4 flex flex-wrap gap-3">
        {Array.from({ length: 19 }).map((_, i) => (
          <div
            key={i}
            className="h-7 w-20 rounded-full bg-line animate-pulse"
          />
        ))}
      </div>

      {/* Photos */}

<div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-5 lg:gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="
              rounded-xl
              border
              border-line
              bg-card
              overflow-hidden
            "
          >
            {/* Image */}

            <div className="aspect-[5/5] bg-surface animate-pulse" />

            {/* Card content */}

            <div className="p-3 space-y-3">

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-line animate-pulse" />
                <div className="h-4 w-28 rounded bg-line animate-pulse" />
              </div>

              <div className="h-4 w-full rounded bg-line animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-line animate-pulse" />

              <div className="flex justify-between pt-2">
                <div className="h-4 w-14 rounded bg-line animate-pulse" />
                <div className="h-4 w-10 rounded bg-line animate-pulse" />
              </div>

            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}

if (error) {
  return (
    <PageContainer>
      <PageHeader title="Explore" />

<ErrorState
  title="Couldn't load Explore"
  description="Please check your connection and try again."
  onRetry={handleRetry}
/>
    </PageContainer>
  );
}

function handleRetry() {
  setLoading(true);
  setError(false);

  loadExplore();
}

return (
    <PageContainer>
      <PageHeader title="Explore" />

      {/* Search */}

<div className="font-sans mt-6 w-full">
        <SearchBar
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      {/* Categories */}

      <div className="font-sans mt-5">
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {/* Photos */}

<div className="mt-7">
  {filteredPhotos.length === 0 ? (
    <EmptyState
      title="No photos found"
      description="Try changing your search or selecting another category."
    />
  ) : (
    <PhotoGrid
      photos={filteredPhotos}
      onPhotoClick={setSelectedPhotoId}
    />
  )}
</div>

      {/* Details */}

{selectedPhotoId && (
  <PhotoDetail
    photoId={selectedPhotoId}
    onClose={() => setSelectedPhotoId(null)}
    onDeleted={(deletedId) => {
      setPhotos((previous) => previous.filter((p) => p.id !== deletedId));
    }}
    onUpdated={(id, updatedFields) => {
      setPhotos((previous) =>
        previous.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
      );
    }}
  />
)}
    </PageContainer>
  );
}

export default Explore;