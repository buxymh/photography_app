import SettingSection from "../SettingSection";

export default function StorageSection({
  storage,
}) {
  const {
    used_bytes,
    quota_bytes,
    photos_count,
    albums_count,
    average_photo_size,
  } = storage;

  const usedMB = (used_bytes / 1024 / 1024).toFixed(1);
  const quotaMB = (quota_bytes / 1024 / 1024).toFixed(0);
  const averageMB = (average_photo_size / 1024 / 1024).toFixed(1);

  const percentage = Math.min(
    (used_bytes / quota_bytes) * 100,
    100
  );

  return (
    <SettingSection
      id="storage"
      title="Storage"
      description="Manage your uploaded content."
    >
      <div className="space-y-8">

        <div>

          <div className="w-full h-3 rounded-full bg-surface overflow-hidden">

            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{
                width: `${percentage}%`,
              }}
            />

          </div>

          <p className="mt-3 text-sm text-muted">
            {usedMB} MB used of {quotaMB} MB
          </p>

        </div>

        <div className="grid grid-cols-3 gap-8">

          <div>

            <p className="text-3xl font-semibold text-ink">
              {photos_count}
            </p>

            <p className="text-sm text-muted">
              Photos
            </p>

          </div>

          <div>

            <p className="text-3xl font-semibold text-ink">
              {albums_count}
            </p>

            <p className="text-sm text-muted">
              Albums
            </p>

          </div>

          <div>

            <p className="text-3xl font-semibold text-ink">
              {averageMB} MB
            </p>

            <p className="text-sm text-muted">
              Average Photo Size
            </p>

          </div>

        </div>

      </div>
    </SettingSection>
  );
}