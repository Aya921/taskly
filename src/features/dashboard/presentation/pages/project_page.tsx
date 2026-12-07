import AddProjectIcon from "../../../../assets/images/addProject.svg?react";
import Tip from "../../../../assets/images/tip.svg?react";
import { Button } from "../../../../shared/components/button";
import { InputField } from "../../../../shared/components/input_field";
import { TextAreaField } from "../../../../shared/components/text_area_field";

export function ProjectPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* the header of the page */}
      <div className="flex flex-col gap-4">
        {/* the navigationbar */}
        <div className="flex text-label-medium-2 uppercase">
          <p className="mr-2">Projects</p>
          <span className="px-[6px]">{">"}</span>
          <p>Add new project</p>
        </div>

        {/* the header  of the page */}
        <p className="text-display-medium text-primary-default">
          {" "}
          Add New Project{" "}
        </p>
      </div>

      <div className="flex flex-col w-full max-w-[672px] ">
       <div className=" flex flex-col bg-yellow-200 px-8 pt-8 pb-12 gap-8" >
       <div className="flex gap-4 bg-red-200  py-8">
          <div className="flex items-center justify-center rounded-[4px] bg-palette-029 p-3">
            <AddProjectIcon />
          </div>

          <div className="flex flex-col">
            <p className="text-heading-h2">Initialize New Project</p>
            <p className="text-body-medium-2">
              Define the scope and foundational details of your project.
            </p>
          </div>
        </div>

        
          <form className="flex w-full flex-col gap-8 bg-pink-300 " onSubmit={() => {}}>
            <InputField
              label="Project Title"
              placeholder="yourname@company.com"
              //  register={register("email")}
              // error={errors.email?.message}
              autoComplete="email"
            />
            <TextAreaField
              label="Project Description"
              placeholder="Enter your project description"

              autoComplete="projectDescription"
            />
          </form>
     

        <div className="flex justify-between text-label-medium bg-blue-300 pt-4">
          <Button isValid={true} type="button" className="px-6 py-3">
            Cancel
          </Button>
          <div className="flex-1"></div>
          <Button
            isValid={true}
            type="submit"
            className="bg-linear-to-r from-[#003D9B] to-[#0052CC] px-8 py-3"
          >
            Create Project
          </Button>
        </div>
       </div>

       <div className="flex gap-3 bg-red-400 py-6 items-center justify-center ">
          <Tip className="w-[12px] h-[15px] " />
          <p className="text-label-medium-2 text-palette-012">
            Pro Tip: <span className="text-body-small-2">You can invite project members and assign epics immediately after the initial creation process.</span>
          </p>
        </div>

       
      </div>
    </div>
  );
}
