import RightCardContent from "./RightCardContent"
import RightContentImg from "./RightCardImg"

const RightCard = (props) => {
    return (

        <div className='h-full w-70 relative  rounded-4xl overflow-hidden shrink-0 '>

            <RightContentImg img={props.img} />
            <RightCardContent intro={props.intro} tag={props.tag} id={props.id} color={props.color}/>
        </div>



    )
}

export default RightCard
