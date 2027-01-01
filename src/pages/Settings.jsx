import UpdateSettingsForm from "../features/settings/UpdateSettingsForm";

const Settings = () => {
  return (
    <>
      <h1>Update Hotel Settings</h1>
      <div className="flex flex-col gap-4">
        <UpdateSettingsForm />
      </div>
    </>
  );
};

export default Settings;
