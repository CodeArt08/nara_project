import React from 'react'

function SingleCard(props) {
    const { title, totalNumber, icon } = props.item;
    return (
        <div className='SingleCard'>
            <div className='content'>
                <div className="card_icon">
                    <img src={icon} alt={title} width="30" height="30" />
                </div>
                <div className="card_content">
                    <div className='title'>{title}</div>
                    <span className='number'> {totalNumber}</span>
                </div>
            </div>

        </div>
    )
}

export default SingleCard