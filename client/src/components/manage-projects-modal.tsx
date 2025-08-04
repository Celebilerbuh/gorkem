"use client"

import type React from "react"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ManageProjectsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ManageProjectsModal({ open, onOpenChange }: ManageProjectsModalProps) {
  const [editingProject, setEditingProject] = useState<any>(null)
  const [formData, setFormData] = useState({ name: "", description: "" })
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("/api/projects")
      if (!response.ok) throw new Error("Failed to fetch projects")
      return response.json()
    },
  })

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/projects/${id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete project")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      toast({ title: "Başarılı", description: "Proje başarıyla silindi" })
    },
    onError: () => {
      toast({ title: "Hata", description: "Proje silinirken hata oluştu", variant: "destructive" })
    },
  })

  const updateProjectMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to update project")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      toast({ title: "Başarılı", description: "Proje başarıyla güncellendi" })
      setEditingProject(null)
      setFormData({ name: "", description: "" })
    },
    onError: () => {
      toast({ title: "Hata", description: "Proje güncellenirken hata oluştu", variant: "destructive" })
    },
  })

  const handleEdit = (project: any) => {
    setEditingProject(project)
    setFormData({ name: project.name, description: project.description || "" })
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      toast({ title: "Hata", description: "Proje adı gereklidir", variant: "destructive" })
      return
    }
    updateProjectMutation.mutate({
      id: editingProject.id,
      data: {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
      },
    })
  }

  const handleDelete = (id: string) => {
    if (confirm("Bu projeyi silmek istediğinizden emin misiniz?")) {
      deleteProjectMutation.mutate(id)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Projeleri Yönet</DialogTitle>
        </DialogHeader>

        {editingProject && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle className="text-lg">Proje Düzenle</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Proje Adı</Label>
                  <Input
                    id="edit-name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-description">Açıklama</Label>
                  <Textarea
                    id="edit-description"
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setEditingProject(null)}>
                    İptal
                  </Button>
                  <Button type="submit" disabled={updateProjectMutation.isPending}>
                    {updateProjectMutation.isPending ? "Güncelleniyor..." : "Güncelle"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-4">Yükleniyor...</div>
          ) : (
            <div className="grid gap-4">
              {projects?.map((project: any) => (
                <Card key={project.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{project.name}</h3>
                        {project.description && <p className="text-sm text-gray-600 mt-1">{project.description}</p>}
                        <span className="text-xs text-gray-500 mt-2 block">
                          {new Date(project.createdAt).toLocaleDateString("tr-TR")}
                        </span>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(project)}
                          disabled={editingProject?.id === project.id}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(project.id)}
                          disabled={deleteProjectMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
