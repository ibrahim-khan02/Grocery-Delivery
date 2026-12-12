import { CheckIcon, MapPinIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import type {Address} from '../types'
interface AddressCardProps
{
    add : Address;
    onEditHandler:(add: Address )=>void
    setAddresses :(addresses :  Address[])=>void

}
    export const AddressCard = ({add, onEditHandler, setAddresses} : AddressCardProps) => {
        const handleDelete = async (id: string)=>{
            console.log(id)
        }
  return (
    <div key={add._id} className="max-w-3xl bg-white rounded-2xl p-6 flex items-start justify-between">
        {/* Left */}
        <div className="flex gap-4">
            <div className="size-10 rounded-xl bg-app-cream flex-center shrink-0">
                <MapPinIcon className="size-5 text-app-green"/>

            </div>
            <div className="">
                <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-semibold text-app-green">{add.label}</p>
                    {add.isDefault&& 
                    (
                        <span className="flex-center gap-2 px-2 py-1 text-[10px] font-medium bg-app-green text-white rounded-full">
                            <CheckIcon className="size-2.5"/>
                            Default
                        </span>
                    )}


                </div>
                <p className="text-sm text-app-text-light">{add.address},{add.city},<br/>
                {add.state},{add.zip}

                </p>


            </div>

        </div>

        {/* Right action buttons */}
        <div className="flex items-center gap-1">
            <button className="p-2 text-app-text-light hover:text-app-green hover:bg-app-cream rounded-lg transition-colors" onClick={()=>onEditHandler(add)}>
                <PencilIcon className="size-4"/>
            </button>


             <button className="p-2 text-app-text-light hover:text-app-error hover:bg-red-50 rounded-lg transition-colors" onClick={()=>handleDelete(add._id)}>
                <Trash2Icon className="size-4"/>
            </button>
            

        </div>


      
        </div>
  )
}
