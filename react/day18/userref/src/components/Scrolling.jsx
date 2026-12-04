import { useRef } from "react";

const Scrolling = () => {


    const homeref=useRef(null)
    const helpref=useRef(null)
    const aboutref=useRef(null)
    const contactref=useRef(null)
    const handleClick=(datas)=>{
        datas.current.scrollIntoView({behavior:"smooth"})

    }
    const top=()=>{

        homeref.current.scrollIntoView({
            behavior:"smooth"
        })
    }

    return (

        <>
            <div className="bg-gray-300 flex justify-between items-center p-2 rounded-4xl m-10">
                <div className=" mx-10">
                    logo
                </div>
                <div className="mx-10 flex gap-10">
                    <button onClick={()=>handleClick(homeref)}>Home</button>
                    <button onClick={()=>handleClick(helpref)}>Help</button>
                    <button onClick={()=>handleClick(aboutref)}>About</button>
                    <button onClick={()=>handleClick(contactref)}>Contact</button>
                </div>
            </div>

            <div className=" bg-blue-600 text-white rounded-4xl p-5 m-10" ref={homeref}>
                <h1>my Home</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis eos nulla error eligendi doloremque tempore consequatur voluptatibus est, exercitationem officiis veritatis dolorem libero deserunt eius ab in fugit quasi excepturi omnis totam repellat. Architecto veniam ipsum consectetur laboriosam placeat nulla, vero tempore assumenda eos quia officiis saepe autem? Nobis commodi expedita quam ullam soluta fugiat neque excepturi itaque porro assumenda libero officiis quisquam dolorum dolore atque ea ipsam accusantium consectetur quis corporis laborum, provident sed! Asperiores vel a doloremque placeat accusantium voluptas fugit quibusdam quis vero, molestiae deleniti officiis quos aliquid iure adipisci nesciunt, ipsa cum voluptates dolorem quia quo cumque ipsam mollitia. Reprehenderit, corporis similique. Quae quasi enim inventore molestias corporis maiores quibusdam sed, aspernatur magni beatae quaerat perferendis quisquam sint alias aliquid? Aperiam similique et enim ea saepe quo dolore. Consequatur consectetur nihil voluptas asperiores suscipit explicabo pariatur voluptatibus quisquam architecto expedita inventore, exercitationem ipsa amet? Deserunt, laboriosam id enim alias obcaecati ratione culpa? Inventore velit mollitia libero, quo temporibus nulla voluptatem eius eaque iste nobis obcaecati aperiam officia excepturi voluptas fuga asperiores vitae! Consequatur suscipit minima iure. Fuga excepturi totam mollitia eveniet nulla molestiae placeat est accusamus exercitationem unde minus earum, ipsa quibusdam, asperiores quisquam? Optio, officiis quam! Magni earum culpa velit id dolorum excepturi magnam illo praesentium, vitae consectetur perferendis assumenda eaque, cupiditate aliquam tempora rem iste itaque nulla facere. Ea dolore et quis accusantium molestias exercitationem, quasi, temporibus, illo adipisci aut modi obcaecati fuga eveniet iusto commodi molestiae maiores. Accusantium sed voluptatem rerum sint, cumque in sunt, perspiciatis similique nostrum aspernatur illum tenetur deserunt. Laborum quos beatae consectetur excepturi esse, dolores voluptatibus, aut autem ipsam odio rem. Facere odit, at culpa saepe, corrupti consectetur, voluptates praesentium in eaque nihil animi rerum quos illum. Amet, odio voluptatibus quia soluta, eius nobis at possimus voluptate necessitatibus sit id atque laboriosam nisi rem eveniet expedita, vero repellendus. Laborum sed possimus, impedit at consequatur corrupti quidem tenetur. Repellat animi minus sunt aut numquam quos. Non, ab illo commodi itaque, fuga temporibus laborum hic maiores, aut iste ipsum? Reprehenderit nesciunt provident nemo eos laboriosam numquam et qui est sed cupiditate repellendus sapiente delectus modi, exercitationem quod, tempora nobis eligendi necessitatibus vitae libero iusto temporibus suscipit totam expedita. Quod aliquid, quasi rem porro nobis maiores enim pariatur possimus natus tenetur facilis earum molestias error praesentium dicta. Facere nulla pariatur ad praesentium. Dolorum, hic repellendus velit culpa ut reiciendis cumque, ad atque ea quisquam vitae sapiente saepe possimus facilis suscipit provident sint, dolor modi repellat quas natus quos. Corrupti numquam enim beatae doloribus sunt fugiat! Illum sequi dicta, repellendus necessitatibus, in facilis ducimus, mollitia rem quae placeat sint provident nemo? Saepe facilis at amet enim, architecto odit. At labore aliquam doloribus, incidunt voluptates culpa fugiat dolores consequuntur eum harum ullam rem veritatis dolorem modi corporis placeat? Asperiores voluptatum natus corrupti doloribus consequatur esse eius omnis atque accusamus dolores voluptates temporibus, labore sequi explicabo. Corrupti minima delectus ipsam impedit, tempore voluptatum assumenda voluptatibus tenetur nemo dicta cum iure rerum commodi earum perferendis accusantium.</p>

            </div>
            <div className=" bg-yellow-600 text-white rounded-4xl p-5 m-10" ref={helpref}>
                <h1>Help</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore neque ut sed debitis illum impedit exercitationem eligendi adipisci non, cupiditate tenetur voluptas dolor suscipit, incidunt officia. Beatae repellendus fuga, maiores consequuntur amet id libero dolores dicta quis placeat corporis nostrum veniam ratione dolor consectetur earum aspernatur hic, rerum non vero? Harum ipsa voluptas ut dolor? Doloremque, enim vel, odit at hic quisquam dicta amet ipsum veniam voluptate id consequatur quos maiores aperiam fugiat consequuntur officia nemo optio earum, asperiores laudantium libero. Ipsam sit velit alias adipisci voluptatem maiores repudiandae reiciendis officiis inventore temporibus dolor esse, id a hic nam ea dolores doloribus, molestias minima provident necessitatibus sint harum! Omnis repellendus est odit ad? Iusto quisquam dignissimos nostrum corrupti id saepe ratione fugit reiciendis quia iure totam quis sapiente distinctio, velit magnam architecto harum eum tempora quam est repudiandae rem, corporis vel qui! Vero impedit deleniti, soluta quam magnam ratione commodi, sit aliquam reiciendis asperiores voluptatibus saepe facilis quae incidunt reprehenderit, tempora laboriosam repellat illo nostrum minus rerum velit dignissimos quasi eaque? Enim quis quas quidem molestias, tempore et maxime nemo laborum distinctio minus harum dolorem molestiae voluptatum beatae. Aspernatur reprehenderit harum beatae inventore doloribus dicta pariatur minus ad soluta dolorum!</p>
            </div>
            <div className=" bg-green-600 text-white rounded-4xl p-5 m-10" ref={aboutref}>
                <h1>about</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate distinctio deleniti sit necessitatibus praesentium? Quisquam quos enim magni omnis distinctio quam maxime, corrupti perspiciatis reiciendis dolor nemo unde esse adipisci, rerum, delectus tempora. Perferendis nemo illum deleniti! Nesciunt nemo ratione autem quidem iure eaque aliquid tempora minus consequuntur iusto? Velit, repudiandae. Facere consequatur animi quia modi. Delectus, veritatis eius. Et ipsam doloremque dolores eveniet soluta voluptatibus iure rem aut! Commodi, consequatur ipsa suscipit magnam dolores ducimus nemo quasi quibusdam temporibus deserunt inventore ratione, similique sapiente dolor aspernatur! Optio libero quo voluptas debitis aspernatur rem odit cupiditate totam, magnam facere, tempora saepe vero animi, culpa ex qui delectus iusto? Inventore praesentium explicabo sit voluptates, fugiat ipsum reiciendis corrupti harum. Veritatis tenetur, ex dignissimos optio quo, magnam veniam aperiam soluta asperiores iste at accusantium perferendis nobis quod voluptatibus porro eum obcaecati molestiae! Incidunt soluta unde fugiat porro. Iusto atque iure sint ea, veniam neque error eius? Cupiditate placeat expedita doloremque, asperiores, fuga non, molestias minima beatae harum deserunt eum alias praesentium. Animi dolorem veniam reprehenderit ullam, soluta deserunt excepturi corporis eum quos, nisi id, aliquid fugiat explicabo non ratione tempore ad dicta minus eveniet asperiores. Perferendis consectetur, dolore, doloribus aspernatur ea a neque eveniet corrupti omnis eius cumque sequi sint quasi iste cupiditate quisquam. Totam eveniet suscipit minima. Sunt enim aliquam modi exercitationem consectetur eos ad magni esse! Officiis aperiam adipisci quas quo accusamus quis, non quidem qui deserunt! Dolores facilis error repellat quaerat, harum nesciunt hic. Tempore fuga, quae delectus id dolorem et? Voluptatibus autem modi vel dolorum, non dicta, eos harum corporis culpa amet eveniet nemo, soluta quo! Illum illo assumenda quod debitis corrupti accusamus natus! Quae recusandae, esse odio vel inventore, ea repellat voluptatum assumenda at unde dicta, facere accusantium ipsum? Non quibusdam doloribus perferendis dolorem, error ipsum magnam quo harum excepturi alias accusantium maxime quasi sit iusto, aliquam similique autem voluptatem ab velit? Consequuntur magnam voluptatem illo quos unde perspiciatis magni amet laboriosam quia, alias sapiente sed velit vel, voluptas veniam placeat, facere repellat fugit fugiat quis. Nam sit dolor omnis tenetur consequatur quam minus, dignissimos possimus porro aspernatur tempora tempore saepe ipsa iure, placeat facilis, distinctio sed similique. Animi maxime obcaecati quae assumenda est fugiat perspiciatis rerum dignissimos explicabo adipisci cupiditate officia, vel corporis similique repellat tenetur culpa accusamus recusandae molestias aperiam quos. Maxime et placeat repellendus itaque iure dolore laudantium, ut fuga quaerat impedit. Rerum, commodi.</p>
            </div>
            <div className=" bg-red-600 text-white rounded-4xl p-5 m-10" ref={contactref}>
                <h1>contact</h1>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi dolor corporis vero illo quaerat exercitationem similique earum temporibus eos iure illum, saepe deleniti ipsam fuga eligendi! Dolores voluptates facilis libero id velit nihil? Excepturi ab voluptates doloremque sequi minima assumenda pariatur. Molestiae nostrum quas sed obcaecati inventore non. Inventore a aliquam sapiente impedit, aperiam quam ad enim velit in qui necessitatibus est et exercitationem fugiat maxime minima blanditiis! In rem voluptas quo fugit dolorem ducimus et optio perspiciatis voluptatem quibusdam quae ea voluptates blanditiis cum eligendi nihil non esse officiis libero, repellat recusandae quaerat necessitatibus? Veritatis nam laudantium id. Qui similique doloremque inventore fuga corrupti eius, ab tempora omnis, blanditiis pariatur eum labore dolore consequuntur numquam! Dolores placeat velit consequatur, obcaecati aliquam minima quidem quam, eum voluptates expedita asperiores suscipit ut, ducimus impedit omnis. Quod assumenda doloremque consequatur non nemo voluptas delectus voluptatum eligendi, iusto fugit dicta aliquid reprehenderit suscipit?</p>
            </div>
            <div>
                <button  onClick={top}>go to top</button>
            </div>
        </>
    )
};
export default Scrolling;