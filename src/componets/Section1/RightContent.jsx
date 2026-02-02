import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props.users)
  return (
    <div id='right' className=' h-full flex flex-nowrap overflow-x-auto gap-10 p-4'>
    {props.users.map(function (elem,idx) {

      return <RightCard key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} color={elem.color}/>
      

    })}
    </div>
  )
}

export default RightContent
