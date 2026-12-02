<template>
  <div class="at-page">
    <BusinessNavbar />
    <div v-if="!canUse" class="at-no-perm">
      当前账号未开通「录音识别」权限，请联系管理员在业务用户权限中开启。
    </div>
    <div v-else class="at-wrap">
      <div class="at-head">
        <div>
          <h2 class="at-title">录音识别</h2>
          <p class="at-sub">上传录音文件，自动转写并生成结构化总结。无需先录入工作大事记。</p>
        </div>
        <div class="at-head-actions">
          <el-select v-model="currentId" placeholder="选择历史记录" size="default" style="width: 220px" @change="onSelectSession">
            <el-option v-for="h in history" :key="h.id" :label="sessionLabel(h)" :value="h.id" />
          </el-select>
          <el-button type="primary" plain @click="newSession">
            <el-icon><Plus /></el-icon> 新建识别
          </el-button>
        </div>
      </div>

      <el-card v-loading="audioLoading" class="at-card">
        <div class="section-header">
          <span class="section-icon"><el-icon><Headset /></el-icon></span>
          <span class="section-title">录音文件</span>
          <el-tag v-if="audioProcessing" size="small" type="warning" effect="plain">
            <el-icon class="is-loading"><Loading /></el-icon> 处理中
          </el-tag>
          <el-tag v-else-if="audioStatus === 'completed'" size="small" type="success" effect="plain">总结完成</el-tag>
          <el-tag v-else-if="audioStatus === 'asr_completed'" size="small" type="primary" effect="plain">转写完成</el-tag>
          <el-tag v-else-if="audioStatus === 'summary_failed'" size="small" type="warning" effect="plain">总结失败</el-tag>
          <el-tag v-else-if="audioStatus === 'asr_failed' || audioStatus === 'failed'" size="small" type="danger" effect="plain">识别失败</el-tag>
        </div>

        <div class="audio-section">
          <div v-if="audioFiles.length > 0" class="audio-loaded">
            <div v-for="(af, idx) in audioFiles" :key="idx" class="audio-player-card">
              <div class="audio-info">
                <el-icon><Headset /></el-icon>
                <span class="audio-name">{{ af.name || '录音' + (idx + 1) }}</span>
                <span v-if="af.duration" class="audio-size">{{ formatDuration(af.duration) }}</span>
                <el-tag v-if="af.status === 'ok'" size="small" type="success" effect="plain">已识别</el-tag>
                <el-tag v-else-if="af.status === 'error'" size="small" type="danger" effect="plain">识别失败</el-tag>
                <el-tag v-else-if="af.status === 'pending'" size="small" type="info" effect="plain">待识别</el-tag>
              </div>
              <div class="audio-actions">
                <audio :src="af.url" controls class="mini-audio-player" />
                <el-popconfirm title="确定删除该录音文件吗？" confirm-button-text="删除" cancel-button-text="取消" @confirm="handleDeleteSingleFile(idx)">
                  <template #reference>
                    <el-button size="small" type="danger" :icon="Delete" circle />
                  </template>
                </el-popconfirm>
              </div>
            </div>
          </div>

          <div v-if="audioUploading && audioUploadList.length > 0" class="audio-upload-progress">
            <div v-for="(item, idx) in audioUploadList" :key="idx" class="audio-upload-item">
              <span class="audio-upload-label">{{ item.name }} · {{ item.progress }}%</span>
              <el-progress :percentage="item.progress" :stroke-width="6" :show-text="false" />
            </div>
          </div>

          <div v-if="audioStatus !== 'asr_processing' && audioStatus !== 'summarizing'" class="audio-file-actions">
            <el-upload :show-file-list="false" :auto-upload="false" :on-change="onAudioFileChange"
              accept=".wav,.mp3,.m4a,.ogg,.flac,.wma,.aac,.amr,.opus,.webm,.weba">
              <el-button size="small" type="primary" plain>
                <el-icon><Plus /></el-icon> {{ audioFiles.length > 0 ? '追加录音文件' : '上传录音文件' }}
              </el-button>
            </el-upload>
            <el-button v-if="audioFiles.length > 0" size="small" type="warning" plain @click="handleRetryAudio">
              <el-icon><RefreshRight /></el-icon> 开始识别
            </el-button>
            <el-popconfirm v-if="audioFiles.length > 0" title="确定删除全部录音及转写结果吗？" confirm-button-text="删除" cancel-button-text="取消" @confirm="handleDeleteAudio">
              <template #reference>
                <el-button size="small" type="danger" plain>删除录音</el-button>
              </template>
            </el-popconfirm>
          </div>

          <div v-if="audioStatus === 'asr_processing' || audioStatus === 'summarizing'" class="audio-progress-bar">
            <span class="audio-progress-msg">
              <el-icon class="is-loading"><Loading /></el-icon>
              {{ audioDetail?.progress_message || (audioStatus === 'asr_processing' ? '正在识别...' : '正在生成结构化总结...') }}
            </span>
            <el-progress :percentage="audioDetail?.progress_pct || 0" :stroke-width="4" :show-text="false" style="flex:1;min-width:80px" />
            <el-button size="small" type="danger" text @click="handleCancelAudio">取消</el-button>
          </div>

          <div v-if="audioStatus === 'asr_failed' || audioStatus === 'failed' || audioStatus === 'cancelled'" class="audio-failed-card">
            <el-icon><WarningFilled /></el-icon>
            <span>{{ audioDetail?.audio_summary || '处理失败，可重新上传或点击开始识别' }}</span>
          </div>

          <template v-if="['completed', 'asr_completed', 'summary_failed'].includes(audioStatus)">
            <div class="audio-transcript-section">
              <div class="audio-section-header">
                <span class="section-label">
                  <el-icon><Document /></el-icon> 识别结果
                  <el-tag v-if="audioDetail?.audio_transcript" size="small" type="primary" effect="plain">
                    {{ (audioDetail.audio_transcript || '').length }} 字
                  </el-tag>
                </span>
                <div class="audio-header-actions">
                  <el-button size="small" type="primary" plain @click="handleCopyCurrentVersion">
                    <el-icon><CopyDocument /></el-icon> 一键复制
                  </el-button>
                  <el-dropdown trigger="click" @command="openExportDialog">
                    <el-button size="small" type="success" plain>
                      <el-icon><Document /></el-icon> 导出
                      <el-icon class="el-icon--right"><ArrowDown /></el-icon>
                    </el-button>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="pdf">导出 PDF</el-dropdown-item>
                        <el-dropdown-item command="word">导出 Word</el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </div>
              <el-tabs v-model="audioActiveTab" class="audio-version-tabs">
                <el-tab-pane label="分段原文" name="segmented">
                  <div v-if="!transcriptModified" class="audio-text-content">{{ audioDetail?.audio_transcript_segmented || audioDetail?.audio_transcript || '暂无转写内容' }}</div>
                  <div v-else class="audio-edit-area">
                    <el-input v-model="editTranscript" type="textarea" :rows="8" @input="watchTranscriptEdit" />
                    <div class="audio-edit-actions">
                      <el-button size="small" @click="cancelTranscriptEdit">取消</el-button>
                      <el-button v-if="transcriptModified" size="small" type="primary" @click="handleSaveTranscript">保存转写</el-button>
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="清洁版" name="clean">
                  <div class="audio-markdown-content" v-html="renderMd(audioDetail?.audio_transcript_clean)"></div>
                </el-tab-pane>
                <el-tab-pane label="摘要版" name="summary">
                  <div class="audio-markdown-content" v-html="renderMd(audioDetail?.audio_summary_structured)"></div>
                </el-tab-pane>
              </el-tabs>
            </div>

            <div class="audio-content-actions">
              <el-select v-model="selectedLlmModel" placeholder="选择模型" size="small" clearable style="width:150px">
                <el-option v-for="m in llmModels" :key="m.id" :label="m.name" :value="m.id" />
              </el-select>
              <el-button size="small" type="primary" plain @click="handleRetrySummary">
                <el-icon><Star /></el-icon> 开始总结
              </el-button>
              <el-button size="small" plain @click="downloadAudioDocx">下载 Word</el-button>
              <el-button size="small" plain @click="openTermDrawer">
                <el-icon><Edit /></el-icon> 术语管理
              </el-button>
            </div>
          </template>
        </div>
      </el-card>
    </div>

    <!-- 导出对话框 -->
    <el-dialog v-model="exportDialogVisible" :title="exportType === 'word' ? '导出 Word' : '导出 PDF'" width="420px">
      <div class="export-opt">
        <el-checkbox-group v-model="exportVersions">
          <el-checkbox label="segmented">分段原文</el-checkbox>
          <el-checkbox label="clean">清洁版</el-checkbox>
          <el-checkbox label="summary">摘要版</el-checkbox>
        </el-checkbox-group>
      </div>
      <template #footer>
        <el-button @click="exportDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="exportLoading" @click="confirmExport">生成</el-button>
      </template>
    </el-dialog>

    <!-- 术语校正抽屉 -->
    <el-drawer v-model="termDrawerVisible" title="术语校正" size="420px">
      <div class="term-form">
        <el-input v-model="termForm.original" placeholder="原文（如：火牌）" size="small" />
        <el-input v-model="termForm.replacement" placeholder="替换为（如：伙牌）" size="small" />
        <el-button type="primary" size="small" @click="saveTerm">添加</el-button>
      </div>
      <el-table :data="termCorrections" size="small" style="margin-top:12px">
        <el-table-column prop="original" label="原文" />
        <el-table-column prop="replacement" label="替换" />
        <el-table-column width="60">
          <template #default="{ row }">
            <el-button link type="danger" @click="deleteTerm(row.id)">删</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-button v-if="currentId" type="primary" plain style="margin-top:12px" :loading="termLoading" @click="applyTerms(currentId)">
        应用到当前录音
      </el-button>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Headset, Plus, Delete, RefreshRight, Loading, Document, CopyDocument,
  ArrowDown, Star, Edit, WarningFilled,
} from '@element-plus/icons-vue'
import BusinessNavbar from '@/components/common/BusinessNavbar.vue'
import { useBusinessAuthStore } from '@/stores/businessAuth'
import { useAudioRecording } from '@/composables/useAudioRecording'
import {
  getLedgerList, createLedger, uploadAudio, getAudioDetail, deleteAudio,
  deleteAudioFile, updateAudioTranscript, retryAudioRecognition, retryAudioSummary,
  getAudioVersions, getAudioDocxUrl, getTermCorrections, createTermCorrection,
  deleteTermCorrection, applyTermCorrections, cancelAudioProcessing, getLLMModels,
  exportAudioPdf, exportAudioWord,
} from '@/api/activityLedger'

const businessAuth = useBusinessAuthStore()
// 存量账号未配置该模块时默认放行（与 hasPermission 对 add/import 的向后兼容一致）
const canUse = computed(() => {
  const p = businessAuth.permissions?.audioTranscribe
  return !p || businessAuth.hasPermission('audioTranscribe', 'view')
})
const SESSION_PREFIX = '【录音识别】'
const currentId = ref(null)
const history = ref([])

const audio = useAudioRecording({
  getItemId: () => currentId.value,
  apiUpload: uploadAudio,
  apiDetail: getAudioDetail,
  apiRetry: retryAudioRecognition,
  apiCancel: cancelAudioProcessing,
  apiDelete: deleteAudio,
  apiDeleteFile: deleteAudioFile,
  apiVersions: getAudioVersions,
  apiRetrySummary: retryAudioSummary,
  apiUpdateTranscript: updateAudioTranscript,
  apiLLMModels: getLLMModels,
  apiDocxUrl: (id) => getAudioDocxUrl(id),
  onRefresh: () => { loadHistory() },
  saveHint: '正在准备录音识别，请稍候',
})
const {
  audioUploading, audioUploadList, audioLoading, audioProcessing,
  audioStatus, audioFiles, audioDetail, audioActiveTab,
  editTranscript, transcriptModified, selectedLlmModel,
  termDrawerVisible, termCorrections, termLoading, termForm,
  selectAudioFile, loadAudioDetail, stopPolling, resetAudio, downloadDocx,
  retryAudio: handleRetryAudio, cancelAudio: handleCancelAudio,
  retrySummary: handleRetrySummary, saveTranscript: handleSaveTranscript,
  cancelTranscriptEdit, openTermDrawer, saveTerm, deleteTerm, applyTerms,
  loadLLMModels, watchTranscriptEdit,
  formatDuration, formatFileSize, renderMd,
} = audio

function fmtDt(d) {
  if (!d) return ''
  const dt = new Date(d)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`
}
function sessionLabel(h) {
  return (h.content || '').replace(SESSION_PREFIX, '').slice(0, 24) || `记录 ${h.id}`
}

async function loadHistory() {
  try {
    const res = await getLedgerList({ search: SESSION_PREFIX, page_size: 50 })
    if (res.code === 0) history.value = res.data || []
  } catch { /* ignore */ }
}

async function openSession(id) {
  if (!id) return
  currentId.value = id
  resetAudio()
  await loadAudioDetail(id)
}

function onSelectSession(id) { openSession(id) }

async function newSession() {
  try {
    const now = new Date()
    const res = await createLedger({
      content: SESSION_PREFIX + fmtDt(now),
      date: now.toISOString().slice(0, 16),
    })
    if (res.code !== 0) {
      ElMessage.error(res.message || '新建失败')
      return
    }
    await loadHistory()
    await openSession(res.data.id)
    ElMessage.success('已新建录音识别，请上传录音文件')
  } catch (err) {
    ElMessage.error(err.message || '新建失败')
  }
}

function onAudioFileChange(file) { selectAudioFile(file) }

async function handleDeleteSingleFile(index) {
  if (!currentId.value) return
  if (audioFiles.value.length <= 1) {
    await handleDeleteAudio()
    return
  }
  await audio.deleteAudioFile(currentId.value, index)
}

async function handleDeleteAudio() {
  if (!currentId.value) return
  try {
    await ElMessageBox.confirm('确定删除全部录音及转写结果吗？', '删除确认', {
      confirmButtonText: '删除', cancelButtonText: '取消', type: 'warning',
    })
    await audio.deleteAudio(currentId.value)
  } catch { /* ignore */ }
}

async function downloadAudioDocx() {
  if (!currentId.value) return
  await downloadDocx(currentId.value, `录音识别_${currentId.value}.docx`)
}

async function handleCopyCurrentVersion() {
  const d = audioDetail.value
  if (!d) { ElMessage.warning('暂无内容可复制'); return }
  const tab = audioActiveTab.value
  let text = ''
  if (tab === 'segmented') text = d.audio_transcript_segmented || d.audio_transcript || ''
  else if (tab === 'clean') text = d.audio_transcript_clean || ''
  else text = d.audio_summary_structured || d.audio_summary || ''
  if (!text.trim()) { ElMessage.warning('当前版本暂无内容'); return }
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text; document.body.appendChild(ta); ta.select()
    document.execCommand('copy'); document.body.removeChild(ta)
  }
  ElMessage.success('已复制当前版本内容')
}

const exportDialogVisible = ref(false)
const exportType = ref('pdf')
const exportVersions = ref(['summary'])
const exportLoading = ref(false)

function openExportDialog(type) {
  exportType.value = type
  exportVersions.value = ['summary']
  exportDialogVisible.value = true
}

async function confirmExport() {
  if (!currentId.value || exportVersions.value.length === 0) {
    ElMessage.warning('请选择要导出的版本')
    return
  }
  exportLoading.value = true
  try {
    const fn = exportType.value === 'word' ? exportAudioWord : exportAudioPdf
    const res = await fn(currentId.value, exportVersions.value)
    if (res.code === 0) {
      window.open(res.data.url, '_blank')
      exportDialogVisible.value = false
    } else {
      ElMessage.error(res.message || '导出失败')
    }
  } catch (err) {
    ElMessage.error(err.message || '导出失败')
  } finally {
    exportLoading.value = false
  }
}

onMounted(async () => {
  await loadHistory()
  if (history.value.length) {
    await openSession(history.value[0].id)
  } else {
    await newSession()
  }
  loadLLMModels()
})

onUnmounted(() => { stopPolling() })
</script>

<style scoped>
.at-page { min-height: 100vh; background: #f5f7fa; }
.at-no-perm { max-width: 1180px; margin: 48px auto; padding: 32px; text-align: center; color: #909399; background: #fff; border-radius: 8px; }
.at-wrap { max-width: 1180px; margin: 0 auto; padding: 24px 20px 48px; }
.at-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.at-title { font-size: 22px; color: #17375a; margin: 0 0 6px; }
.at-sub { font-size: 13px; color: #909399; margin: 0; }
.at-head-actions { display: flex; gap: 10px; align-items: center; }
.at-card { border-radius: 8px; }
.section-header { display: flex; align-items: center; gap: 8px; padding-bottom: 12px; border-bottom: 1px solid #ebeef5; margin-bottom: 14px; }
.section-icon { width: 26px; height: 26px; border-radius: 6px; background: #eaf2fb; color: #2b6cb0; display: flex; align-items: center; justify-content: center; }
.section-title { font-weight: 600; font-size: 15px; color: #303133; }
.audio-section { min-height: 120px; }
.audio-loaded { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
.audio-player-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 12px; border: 1px solid #e6ecf3; border-radius: 6px; background: #fafcff; flex-wrap: wrap; }
.audio-info { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #303133; }
.audio-size { color: #909399; font-size: 12px; }
.audio-actions { display: flex; align-items: center; gap: 8px; }
.mini-audio-player { height: 32px; max-width: 320px; }
.audio-upload-progress { margin: 8px 0; }
.audio-upload-item { margin-bottom: 6px; }
.audio-upload-label { font-size: 12px; color: #606266; display: block; margin-bottom: 2px; }
.audio-file-actions, .audio-content-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 0; }
.audio-progress-bar { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #f4f9ff; border-radius: 6px; margin: 10px 0; }
.audio-progress-msg { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #2b6cb0; white-space: nowrap; }
.audio-failed-card { display: flex; align-items: center; gap: 8px; padding: 12px; background: #fef0f0; color: #c0392b; border-radius: 6px; margin: 10px 0; font-size: 13px; }
.audio-transcript-section { margin-top: 10px; border-top: 1px solid #ebeef5; padding-top: 12px; }
.audio-section-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; flex-wrap: wrap; }
.section-label { display: flex; align-items: center; gap: 6px; font-weight: 600; color: #1f4e79; }
.audio-header-actions { display: flex; gap: 8px; }
.audio-text-content { white-space: pre-wrap; line-height: 1.8; font-size: 13px; color: #303133; background: #fafcff; border: 1px solid #e6ecf3; border-radius: 6px; padding: 14px; max-height: 460px; overflow-y: auto; }
.audio-markdown-content { line-height: 1.75; font-size: 13px; color: #303133; background: #fafcff; border: 1px solid #e6ecf3; border-radius: 6px; padding: 14px; max-height: 460px; overflow-y: auto; }
.audio-markdown-content :deep(h2) { font-size: 17px; color: #17375a; margin: 12px 0 6px; }
.audio-markdown-content :deep(h3) { font-size: 15px; margin: 10px 0 4px; }
.audio-markdown-content :deep(ul), .audio-markdown-content :deep(ol) { padding-left: 22px; }
.audio-edit-actions { display: flex; gap: 8px; margin-top: 8px; }
.export-opt { padding: 8px 0; }
.term-form { display: flex; flex-direction: column; gap: 8px; }
@media (max-width: 768px) {
  .at-wrap { padding: 12px; }
  .at-head-actions { width: 100%; }
  .at-head-actions .el-select { flex: 1; }
  .mini-audio-player { max-width: 100%; }
  .audio-player-card { flex-direction: column; align-items: stretch; }
}
</style>
