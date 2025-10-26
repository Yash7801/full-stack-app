import React from 'react'
import Edit from '../img/edit.png'
import Delete from '../img/delete.png'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu'

const Single = () => {
  return (
    <div className="single">
      <div className="content">
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSupKuTjqWHgQGeh4fLCVMyctpRgz_W7N21ag&s' alt='' />
        <div className="user">
          <img src='https://m.media-amazon.com/images/S/pv-target-images/4f995dde6b43fbe45bab9336476a66df17cc83270f06bc5e73492d21edcf7bef.jpg' alt='' />
          <div className="info">
            <span>Axel Blaze</span>
            <p>Posted 8 days ago</p>  
        </div>
        <div className="edit">
          <Link to={`/Context?edit=2`}><img src={Edit} alt='' /></Link>
          <img src={Delete} alt='' />
        </div>
      </div>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro, amet. Nostrum adipisci molestiae sequi deleniti libero beatae veritatis, quod quo quae voluptas harum, incidunt, aperiam ex culpa sit eius ipsa!</h1>
      
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta eveniet labore nisi quia repudiandae voluptas illum consectetur fugiat dolorem! Nostrum eveniet quod facere suscipit blanditiis voluptate minus dicta, qui, et maxime minima, esse tenetur totam ab expedita perferendis numquam sit.

        <br />
        <br />
         Laboriosam deserunt dolorum nemo mollitia autem voluptate possimus laudantium, reprehenderit nobis nihil debitis praesentium officia corporis placeat dicta laborum iusto assumenda molestias ratione eveniet. Rerum maxime ex aspernatur dolorum nisi vitae voluptates ullam praesentium quod. Harum culpa laborum quis tempora deserunt, eaque est quas laboriosam quisquam porro fugiat ullam cupiditate repudiandae ab minima, laudantium ipsam pariatur! Dolores dolore placeat quaerat molestiae ex, pariatur necessitatibus fugit iusto provident quisquam cumque sunt voluptate voluptates magnam quidem, facilis quo, laboriosam modi quam deleniti accusantium nisi temporibus consectetur.

        <br />
        <br />
         Nulla facilis, magnam cumque quas laboriosam dicta modi veniam reprehenderit perspiciatis unde! Quisquam, eveniet! Quisquam, beatae! Quisquam itaque magnam, id cumque possimus laborum
          Exercitationem neque laudantium impedit eius vitae minus corrupti excepturi? Eius officiis earum nobis nihil neque, explicabo consequatur totam ducimus libero dignissimos consectetur ex voluptate eligendi vel iste? Reiciendis quia eligendi quo, repellendus explicabo enim vel porro veritatis, expedita ex adipisci voluptas voluptatem odit assumenda eos aperiam dolore similique sint, voluptate necessitatibus! Rerum, labore? Praesentium quos repudiandae obcaecati, laboriosam cumque quasi ad, officiis consectetur ipsam autem quia provident ab harum recusandae soluta, fuga et vitae fugiat veniam.</p>
    </div>
      <Menu />
    </div>
    )
}

export default Single