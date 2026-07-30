import { useEffect, useState } from "react";
import {
  UploadCloud,
  Image,
  Tag,
  FileText,
} from "lucide-react";

import { getAllCategories } from "../../api/categories.api";
import { uploadPhoto } from "../../api/photos.api";
import SelectionChips from "../common/SelectionChips";
import { getUserById } from "../../api/users.api";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

//const currentUser.id = "housses_id";

function Upload({ onUploadSuccess }) {
  const [categories, setCategories] = useState([]);
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);
  const [error, setError] = useState("");
  const [visibility, setVisibility] = useState("public");
  const { user: currentUser } = useAuth();
  
useEffect(() => {
  if (!currentUser) return;

  getUserById(currentUser.id)
    .then((res) => {
      setVisibility(
        res.data.default_visibility || "public"
      );

      setCategoryId(
        res.data.default_category_id || ""
      );
    })
    .catch(console.error);
}, [currentUser]);

  useEffect(() => {
    getAllCategories()
      .then((response) =>
        setCategories(response.data)
      )
      .catch(console.error);
  }, []);

  const handleSubmit = () => {
    if (!file) {
      setError("Please choose an image.");
      return;
    }

    const formData = new FormData();

    formData.append("image", file);
    formData.append("user_id", currentUser.id);
    formData.append("description", description);
    formData.append("visibility", visibility);

    if (categoryId) {
      formData.append(
        "category_id",
        categoryId
      );
    }

    setError("");
    setIsSubmitting(true);

uploadPhoto(formData)
  .then(async (response) => {

    setFile(null);
    setDescription("");

    const user = await getUserById(currentUser.id);

    setVisibility(
      user.data.default_visibility || "public"
    );

    setCategoryId(
      user.data.default_category_id || ""
    );

    setIsSubmitting(false);

    if (onUploadSuccess) {
      onUploadSuccess(response.data);
    }

    toast.success("Photo uploaded successfully.");
  })
      .catch((error) => {
        console.log(error);
        toast.error("Something went wrong.");

        setError("Error uploading photo.");
        setIsSubmitting(false);
      });
  };

  return (
    <div
      className="
        max-w-6xl
        mx-auto
        rounded-xl
        border
        border-line
        bg-card
        p-8
      "
    >
      <h2
        className="
          text-2xl
          font-bold
          text-ink
          font-display
        "
      >
        Upload a New Photo
      </h2>

      <p
        className="
          mt-2
          text-muted
        "
      >
        Share your best shots with your collection.
      </p>

      <div
        className="
          mt-8
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-8
        "
      >
        {/* LEFT */}
        <div>
          <label
            className="
              relative
              flex
              items-center
              justify-center
              h-[420px]
              rounded-xl
              border-2
              border-dashed
              border-line
              overflow-hidden
              cursor-pointer
              hover:border-primary
              transition-all
            "
          >
            {file ? (
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="
                  w-full
                  h-full
                  object-contain
                  bg-black
                "
              />
            ) : (
              <div
                className="
                  flex
                  flex-col
                  items-center
                  gap-4
                  text-center
                "
              >
                <UploadCloud
                  size={54}
                  className="text-primary"
                />

                <div>
                  <p
                    className="
                      font-semibold
                      text-ink
                    "
                  >
                    Click to choose an image
                  </p>

                  <p
                    className="
                      mt-1
                      text-sm
                      text-muted
                    "
                  >
                    JPG, PNG, WEBP...
                  </p>
                </div>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
            />
          </label>

          {file && (
            <p
              className="
                mt-3
                text-sm
                text-muted
                truncate
              "
            >
              {file.name}
            </p>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-6">
                    <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-ink
                mb-2
              "
            >
              <FileText size={16} />
              Description
            </label>

            <textarea
              rows={6}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Tell people something about this photo..."
              className="
                w-full
                rounded-xl
                border
                border-line
                bg-background
                px-4
                py-1
                resize-none
                outline-none
                focus:border-primary
              "
            />
          </div>

          <div>
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-ink
                mb-1
              "
            >
              <Tag size={16} />
              Category
            </label>

            <select
              value={categoryId}
              onChange={(e) =>
                setCategoryId(e.target.value)
              }
              className="
                w-full
                rounded-xl
                border
                border-line
                bg-background
                px-4
                py-3
                outline-none
                focus:border-primary
              "
            >
              <option value="">
                No category
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
  <label
    className="
      flex
      items-center
      gap-2
      text-sm
      font-semibold
      text-ink
      mb-2
    "
  >
    Visibility
  </label>

  <SelectionChips
    rounded="xl"
    value={visibility}
    onChange={setVisibility}
    options={[
      {
        label: "Public",
        value: "public",
      },
      {
        label: "Private",
        value: "private",
      },
    ]}
  />
</div>

          {file && (
            <div
              className="
                rounded-xl
                border
                border-line
                bg-background
                p-4
              "
            >
              <div className="flex items-center gap-3">
                <Image
                  size={22}
                  className="text-primary"
                />

                <div className="min-w-0">
                  <p
                    className="
                      font-medium
                      text-ink
                      truncate
                    "
                  >
                    {file.name}
                  </p>

                  <p
                    className="
                      text-sm
                      text-muted
                    "
                  >
                    {(file.size / 1024 / 1024).toFixed(2)}
                    {" MB"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div
              className="
                rounded-xl
                bg-red-50
                border
                border-red-200
                px-4
                py-3
                text-red-600
                text-sm
              "
            >
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="
              mt-auto
              h-14
              rounded-xl
              bg-primary
              text-white
              font-semibold
              hover:bg-primary-hover
              disabled:opacity-50
              disabled:cursor-not-allowed
              transition-all
            "
          >
            {isSubmitting
              ? "Uploading..."
              : "Upload Photo"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Upload;
      