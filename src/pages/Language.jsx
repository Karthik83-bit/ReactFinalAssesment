import LanguageForm from "../components/language/LanguageForm";
import LanguageHeader from "../components/language/LanguageHeader";
import Spinner from "../components/dashboard/Spinner";
import StatusModal from "../components/dashboard/StatusModal";
import { useLanguageUpdate } from "../services/useLanguageUpdate";
import { storage } from "../utils/storage";

// This page allows users to view and update the language settings for their VPA.
// It fetches the current language and available language options, and provides a form for updating the language.
function Language() {
  const selectedProfile = storage.getSelectedProfile();

  const vpaId = selectedProfile?.vpa_id || "";
  const serialNumber = selectedProfile?.serial_number || "";

  const {
    languages,
    currentLanguage,
    selectedLanguage,
    isLoading,
    isUpdating,
    error,
    successMessage,
    isUpdateDisabled,
    setSelectedLanguage,
    setSuccessMessage,
    handleCancel,
    handleUpdate,
  } = useLanguageUpdate({
    vpaId,
    serialNumber,
  });

  return (
    <div className="min-h-[calc(100vh-58px)] px-0 py-0">
      <LanguageHeader />

      {isLoading ? (
        <Spinner />
      ) : (
        <LanguageForm
          vpaId={vpaId}
          serialNumber={serialNumber}
          currentLanguage={currentLanguage}
          selectedLanguage={selectedLanguage}
          languages={languages}
          error={error}
          isUpdating={isUpdating}
          isUpdateDisabled={isUpdateDisabled}
          onSelectLanguage={setSelectedLanguage}
          onCancel={handleCancel}
          onUpdate={handleUpdate}
        />
      )}

      <StatusModal
        open={Boolean(successMessage)}
        title="Language update request"
        message="Initiated Successfully"
        onClose={() => setSuccessMessage("")}
      />
    </div>
  );
}

export default Language;
