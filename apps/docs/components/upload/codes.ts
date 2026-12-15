import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <YpUpload v-model:file-list="fileList" :http-request="request" />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <yp-upload v-model:file-list="fileList" :http-request="request" />
</template>`,
  react: `import { useState } from 'react'
import { Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest()
  return (
    <>
      <Upload fileList={fileList} onFileListChange={setFileList} httpRequest={request} />
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <YpUpload
    v-model:file-list="fileList"
    multiple
    accept="image/*"
    :http-request="request"
  >
    <YpButton variant="outline">选择图片</YpButton>
  </YpUpload>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <yp-upload
    v-model:file-list="fileList"
    multiple
    accept="image/*"
    :http-request="request"
  >
    <yp-button variant="outline">选择图片</yp-button>
  </yp-upload>
</template>`,
  react: `import { useState } from 'react'
import { Button, Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest()
  return (
    <>
      <Upload
          fileList={fileList} onFileListChange={setFileList}
          multiple
          accept="image/*"
          httpRequest={request}
        >
          <Button variant="outline">选择图片</Button>
        </Upload>
    </>
  )
}`,
};
export const dragCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <YpUpload
    v-model:file-list="fileList"
    drag
    multiple
    :http-request="request"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <yp-upload
    v-model:file-list="fileList"
    drag
    multiple
    :http-request="request"
  />
</template>`,
  react: `import { useState } from 'react'
import { Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest()
  return (
    <>
      <Upload
          fileList={fileList} onFileListChange={setFileList}
          drag
          multiple
          httpRequest={request} />
    </>
  )
}`,
};
export const pictureCardCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <YpUpload
    v-model:file-list="fileList"
    list-type="picture-card"
    accept="image/*"
    :limit="4"
    :http-request="request"
  />
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <yp-upload
    v-model:file-list="fileList"
    list-type="picture-card"
    accept="image/*"
    :limit="4"
    :http-request="request"
  />
</template>`,
  react: `import { useState } from 'react'
import { Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest()
  return (
    <>
      <Upload
          fileList={fileList} onFileListChange={setFileList}
          listType="picture-card"
          accept="image/*"
          limit={4}
          httpRequest={request} />
    </>
  )
}`,
};
export const imgCropCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { ImgCrop, Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <YpImgCrop :aspect="1" resizable movable>
    <YpUpload
      v-model:file-list="fileList"
      list-type="picture-card"
      accept="image/*"
      :limit="4"
      :http-request="request"
    />
  </YpImgCrop>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { ImgCrop, Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest()
</script>

<template>
  <yp-img-crop :aspect="1" resizable movable>
    <yp-upload
      v-model:file-list="fileList"
      list-type="picture-card"
      accept="image/*"
      :limit="4"
      :http-request="request"
    />
  </yp-img-crop>
</template>`,
  react: `import { useState } from 'react'
import { ImgCrop, Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest()
  return (
    <>
      <ImgCrop aspect={1} resizable movable>
          <Upload
            fileList={fileList} onFileListChange={setFileList}
            listType="picture-card"
            accept="image/*"
            limit={4}
            httpRequest={request} />
        </ImgCrop>
    </>
  )
}`,
};
export const directoryCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Button, Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const request = createMockUploadRequest(400)
</script>

<template>
  <YpUpload v-model:file-list="fileList" directory :http-request="request">
    <YpButton>
      <template #icon>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </template>
      上传文件夹
    </YpButton>
  </YpUpload>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Button, Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const request = createMockUploadRequest(400)
</script>

<template>
  <yp-upload v-model:file-list="fileList" directory :http-request="request">
    <yp-button>
      <template #icon>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </template>
      上传文件夹
    </yp-button>
  </yp-upload>
</template>`,
  react: `import { useState } from 'react'
import { Button, Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const request = createMockUploadRequest(400)
  return (
    <>
      <Upload fileList={fileList} onFileListChange={setFileList} directory httpRequest={request}>
          <Button>
            <>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </>
            上传文件夹
          </Button>
        </Upload>
    </>
  )
}`,
};
export const limitCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Upload } from 'yp-plus'

import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'
const fileList = ref([])
const tip = ref('')
const request = createMockUploadRequest()
function onExceed(files: File[]) { tip.value = \`最多 3 个文件，本次选择了 \${files.length} 个\` }
</script>

<template>
  <div>
    <YpUpload
      v-model:file-list="fileList"
      multiple
      :max-count="3"
      :http-request="request"
      @exceed="onExceed"
    />
    <p v-if="tip" class="demo-note">{{ tip }}</p>
  </div>
</template>`,
  vue2: `<script>
import { ref } from 'vue'
import { Upload } from 'yp-ui'
import { createMockUploadRequest, type UploadFileItem } from 'yp-shared'

const fileList = ref([])
const tip = ref('')
const request = createMockUploadRequest()
function onExceed(files: File[]) { tip.value = \`最多 3 个文件，本次选择了 \${files.length} 个\` }
</script>

<template>
  <div>
    <yp-upload
      v-model:file-list="fileList"
      multiple
      :max-count="3"
      :http-request="request"
      @exceed="onExceed"
    />
    <p v-if="tip" class="demo-note">{{ tip }}</p>
  </div>
</template>`,
  react: `import { useState } from 'react'
import { Upload } from 'yp-react'

export function Demo() {
  const [fileList, setFileList] = useState([])
const [tip, setTip] = useState('')
const request = createMockUploadRequest()
function onExceed(files: File[]) { tip.value = \`最多 3 个文件，本次选择了 \${files.length} 个\` }
return (
    <>
      <div>
          <Upload
            fileList={fileList} onFileListChange={setFileList}
            multiple
            maxCount={3}
            httpRequest={request}
            onExceed={onExceed} />
          <p className="demo-note">{{ tip }}</p>
        </div>
    </>
  )
}`,
};
