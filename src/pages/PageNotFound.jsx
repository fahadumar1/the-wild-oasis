import { useMoveBack } from "../hooks/useMoveBack";

//  flex: 0 1 96rem;

function PageNotFound() {
  const moveBack = useMoveBack();

  return (
    <main className="flex h-dvh flex-col items-center justify-center p-16.5">
      <div className="flex flex-col rounded-md border border-gray-100 bg-gray-50 p-16 text-center">
        <h1 className="mb-12">
          The page you are looking for could not be found 😢
        </h1>
        <button onClick={moveBack} size="large">
          &larr; Go back
        </button>
      </div>
    </main>
  );
}

export default PageNotFound;
