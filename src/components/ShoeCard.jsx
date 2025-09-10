

const ShoeCard = ({ imgURL, changeShoeImg, shoeImg }) => {
    
    const handleClick = () => {
        if(shoeImg !== imgURL.bigShoe) {
            changeShoeImg(imgURL.bigShoe)
        }
    }

  return (
    <div className={`border-2 rounded-xl ${shoeImg === imgURL.bigShoe ? 'border-coral-red' : 'border-slate-gray'} cursor-pointer max-sm:flex-1`}
        onClick={handleClick}
     >
        <div className={`flex justify-center items-center bg-[url('/images/thumbnail-background.svg')] bg-center bg-cover sm:w-40 sm:h-40 rounded-xl max-sm:p-4`}>
            <img 
                src={imgURL.thumbnail}
                alt="Shoe Collections"
                width={127}
                height={103}
                className='object-contain'
             />
        </div>
    
    </div>
  )
}

export default ShoeCard
