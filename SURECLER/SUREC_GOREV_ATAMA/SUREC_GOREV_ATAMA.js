/*
  GGTT - SUREC_GOREV_ATAMA
  Normal görev atama ekranının gönderme olayını bağlar.

  Not:
  - Firebase bağlantısını veya ortak yardımcı fonksiyonları yeniden oluşturmaz.
  - Ana uygulamanın mevcut Firebase ve yardımcı fonksiyonlarını kullanır.
  - Ana uygulamaya bağlanırken gerekli mevcut değişken ve fonksiyonlar
    baglaGorevAtama() fonksiyonuna parametre olarak verilecektir.
*/

export function baglaGorevAtama({
  tasksRef,
  addDoc,
  serverTimestamp,
  getSelectedAssignees,
  assigneeCbs,
  getCreateImageData,
  clearCreateImage,
  setMultiAssignees,
  assigneeAllCb,
  getViewedRole,
  getLockedRole,
  showHomeView
}) {
  const addBtn = document.getElementById("addBtn");
  const titleInput = document.getElementById("titleInput");
  const detailInput = document.getElementById("detailInput");

  if (!addBtn || !titleInput || !detailInput) {
    console.warn("SUREC_GOREV_ATAMA: Gerekli ekran elemanları bulunamadı.");
    return () => {};
  }

  const gorevGonder = async () => {
    const title = titleInput.value.trim();
    const detail = detailInput.value.trim();
    const assignees = getSelectedAssignees(assigneeCbs);

    if (!title || !assignees.length) return;

    await Promise.all(
      assignees.map((assignee) =>
        addDoc(tasksRef, {
          title,
          detail,
          imageData: getCreateImageData() || "",
          assignee,
          createdBy: getLockedRole(),
          status: "atandi",
          sourceType: "normal",
          sourceLabel: "Normal Görev Atama",
          createdAt: serverTimestamp(),
          completedAt: null
        })
      )
    );

    titleInput.value = "";
    detailInput.value = "";
    clearCreateImage();
    setMultiAssignees(assigneeAllCb, assigneeCbs, [getViewedRole()]);
    showHomeView("pending");
  };

  addBtn.addEventListener("click", gorevGonder);
  return () => addBtn.removeEventListener("click", gorevGonder);
}
