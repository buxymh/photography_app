import Upload from "../../photo/Upload";

export default function UploadTab({
    onUploadSuccess,
}) {
    return (
        <Upload
        
            onUploadSuccess={onUploadSuccess}
        />
    );
}