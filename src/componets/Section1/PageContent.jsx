import React from 'react'
import LeftContent from '../Section1/LeftContent'
import RightContent from '../Section1/RightContent'

const PageContent = (props) => {
    return (
        <div className='flex py-3 px-16  h-[90vh] gap-10'>
            <LeftContent />
            <RightContent users={props.users}/>
        </div>
    )
}

export default PageContent
