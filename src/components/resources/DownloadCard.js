import React from "react"
import Image from "next/image"
import { fileType } from "../../content/consts"

export default function DownloadCard({ data, category }) {
  let fileImage = null

  switch (data.type) {
    case fileType.DOC:
      fileImage = "/images/icons/files/doc.svg"
      break
    case fileType.PDF:
      fileImage = "/images/icons/files/pdf.svg"
      break
    case fileType.XLS:
      fileImage = "/images/icons/files/xls.svg"
      break
    case fileType.LINK:
      fileImage = "/images/icons/files/link.svg"
      break

    case fileType.PPT:
      fileImage = "/images/icons/files/ppt.svg"
      break
    default:
      fileImage = null
  }

  return (
    <a href={data.url ? data.url : null} target="_blank" rel="noreferrer">
      <div className="shadow-md p-6 cursor-pointer dl-card-no-border min-h-full bg-white">
        <div className="flex justify-between items-end">
          <div className="w-10/12">
            <h3 className="uppercase text-gray-500 text-sm">
              {category.replace("-", " ")}
            </h3>
            <h2 className="h2-title">{data.name}</h2>
          </div>
          {fileImage && <Image src={fileImage} alt="download image" width={100} height={100} className="w-1/6" />}
        </div>
        <p className="mt-6">{data.content}</p>
      </div>
    </a>
  )
}
