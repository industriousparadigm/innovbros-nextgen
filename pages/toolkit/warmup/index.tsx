import styles from "@/styles/Home.module.scss"
import Layout from "@/components/layout"
import { workItems } from "@/content/toolkit/warmup"
import Image from "next/image"
import Link from "next/link"
import { slugify } from "@/utils/slugify"

export default function Work() {
  return (
    <Layout title="Warm-up Energisers">
      <div className={styles.basicCenter}>
        <div className={styles.pageContent}>
          <div className={styles.itemsGrid}>
            {workItems.map((item) => (
              <Link key={item.title} href={`/toolkit/warmup/${slugify(item.title)}`}>
                <div className={styles.gridItem}>
                  <h3 style={{ height: "50px" }}>{item.title}</h3>
                  <div style={{ position: "relative", height: "200px" }}>
                    <Image
                      src={
                        item.coverImage
                          ? `/${item.coverImage}`
                          : "/mystery-box.png"
                      }
                      alt={item.title}
                      fill
                      sizes="(min-width: 476px) and (max-width: 700px) 80vw, (max-width: 1700px) 380px, 27vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <p>{item.description}</p>
                  <br />
                  <h5>
                    Read more <span>-&gt;</span>
                  </h5> 
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
