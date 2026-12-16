import Layout from "@/components/layout"
import styles from "@/styles/Home.module.scss"
import { workItems } from "@/content/toolkit/warmup"
import { slugify } from "@/utils/slugify"
import Image from "next/image"
import Link from "next/link"
import { GetStaticPaths, GetStaticProps } from "next"
import { WorkItem as WorkItemType } from "@/content/types"

export const getStaticPaths: GetStaticPaths = () => ({
  paths: workItems.map((item) => ({ params: { slug: slugify(item.title) } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: {
    item: workItems.find((item) => params?.slug === slugify(item.title)),
  },
})

const WorkItem = ({ item }: { item: WorkItemType }) => {
  return (
    <Layout
      title={item.title}
      description={item.description}
      image={item.coverImage ? `/${item.coverImage}` : undefined}
    >
      <div className={styles.basicCenter}>
        <div className={styles.pageContent}>
          <h2>{item.title}</h2>
          <br />
          {item.content.map((block, i) => {
            switch (block.type) {
              case "Image": {
                return (
                  <div key={i}>
                    <div style={{ position: "relative", height: "400px" }}>
                      <Image
                        src={
                          block.image ? `/${block.image}` : "/mystery-box.png"
                        }
                        alt={block.alt ?? item.title}
                        fill
                        sizes="80vw"
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                    <br />
                  </div>
                )
              }
              case "Paragraph":
              default: {
                return (
                  <div key={i}>
                    {block.url ? (
                      <p className={styles.description}>
                        <Link href={block.url}>
                          <a className={styles.description}>{block.text}</a>
                        </Link>
                        </p>
                    ) : (
                    <p className={styles.description}>{block.text}</p>
                    )}
                    <br />
                  </div>
                )
                return null
              }
            }
          })}
        </div>
      </div>
    </Layout>
  )
}

export default WorkItem
