import Layout from "@/components/Layout"
import PrimaryButton from "@/components/Button/PrimaryButton"

export default function Room() {
  return (
    <>
      <Layout>
        <div className="flex items-center justify-center bg-blue-100 h-100 ">
          <div className="w-4/6">
            <div className="bg-gray-200 h-100 flex items-center justify-center">
              <span className="text-xl ">Camera</span>
            </div>
          </div>
          <div className="w-2/6">
            <div className="bg-blue-200 h-100 flex items-center justify-center flex-col gap-2">
              <h2 className="text-3xl text-gray-800 p-5">Ask to join ?</h2>
              <PrimaryButton className="p-5">Join</PrimaryButton>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
